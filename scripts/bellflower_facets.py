"""Original four-panel Sketch 3 section construction, parameterized in millimetres."""
from math import cos, sin, sqrt, pi, radians
import build123d as cad
from OCP.BRepBuilderAPI import BRepBuilderAPI_MakeFace
from OCP.Geom import Geom_BSplineSurface
from OCP.gp import gp_Pnt
from OCP.TColgp import TColgp_Array2OfPnt
from OCP.TColStd import TColStd_Array2OfReal, TColStd_Array1OfReal, TColStd_Array1OfInteger

Q = sqrt(.5)
cw = cos(pi/8)
circle_q = [(Q,-Q,1.),(1.,-sin(pi/8)/cw,cw),(1.,0.,1.)]
hom = [(x*w,y*w, w) for x,y,w in circle_q]
blend = lambda a,b,t: tuple((1-t)*x+t*y for x,y in zip(a,b))
crv = [hom[0],blend(hom[0],hom[1],2/3), blend(hom[1],hom[2],1/3),hom[2]]
crv = [(x/w,y/w,w) for x,y,w in crv]
crv += [(x,-y,w) for x,y,w in crv[2::-1]]
relief = (0,.18,.69,1,.69,.18,0)

def arr(typ, vals):
    a=typ(1,len(vals))
    for k,v in enumerate(vals,1): a.SetValue(k,v)
    return a

def section(r, z, fullness, rise, side):
    # A circular shoulder transforms into a four-sided section. Each long
    # crease ends exactly at the low point of its petal.
    phi=radians(-45+90*side)
    curve=[]
    for (x,y,w), h in zip(crv,relief):
        x=r*(Q + (x-Q)*(fullness-Q)/(1.-Q)); y*=r
        curve.append((x*cos(phi)-y*sin(phi),x*sin(phi)+y*cos(phi),z+rise*h,w))
    return curve

def face(rows):
    n=len(rows)
    pts=TColgp_Array2OfPnt(1,7,1,n)
    weights=TColStd_Array2OfReal(1,7,1,n)
    for j,row in enumerate(rows,1):
        for i,(x,y,z,w) in enumerate(row,1):
            pts.SetValue(i,j,gp_Pnt(x,y,z)); weights.SetValue(i,j,w)
    surface=Geom_BSplineSurface(pts,weights,
        arr(TColStd_Array1OfReal,(0,.5,1)),arr(TColStd_Array1OfReal,(0,1)),
        arr(TColStd_Array1OfInteger,(4,3,4)),arr(TColStd_Array1OfInteger,(n,n)),
        3,n-1,False,False)
    return cad.Face(BRepBuilderAPI_MakeFace(surface,1e-7).Face())

def skinned_part(stations, gauge, name):
    faces=[]
    for side in range(4):
        outer=[section(*s,side) for s in stations]
        inner=[section(r-th,z,f,rz,side) for (r,z,f,rz),th in zip(stations,gauge)]
        faces.extend([face(outer),face(inner),face([inner[0],outer[0]]),face([outer[-1],inner[-1]])])
    solid=cad.Solid(cad.Shell(faces))
    assert solid.is_valid and solid.volume>0 and len(solid.solids())==1,(name,solid.volume)
    solid.label=name
    return solid

