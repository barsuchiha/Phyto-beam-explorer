"""Four-petal trimmed shell on a revolved Bézier meridian, in millimetres."""
from math import pi
import build123d as cad
from OCP.BRepBuilderAPI import BRepBuilderAPI_MakeFace,BRepBuilderAPI_MakeEdge,BRepBuilderAPI_MakeWire,BRepBuilderAPI_Sewing
from OCP.BRepLib import BRepLib
from OCP.Geom import Geom_BezierCurve, Geom_SurfaceOfRevolution
from OCP.Geom2d import Geom2d_BezierCurve
from OCP.TColgp import TColgp_Array1OfPnt,TColgp_Array1OfPnt2d
from OCP.gp import gp_Pnt,gp_Pnt2d,gp_Ax1,gp_Dir
from OCP.TopoDS import TopoDS

AXIS=gp_Ax1(gp_Pnt(0,0,0),gp_Dir(0,0,1))
def bez2(pts):
    arr=TColgp_Array1OfPnt2d(1,len(pts))
    for k,(u,v) in enumerate(pts,1):arr.SetValue(k,gp_Pnt2d(u,v))
    return Geom2d_BezierCurve(arr)
def meridian(profile, offset):
    points=TColgp_Array1OfPnt(1,4)
    for k,(r,z) in enumerate(profile,1):points.SetValue(k,gp_Pnt(r-offset,0,z))
    return Geom_SurfaceOfRevolution(Geom_BezierCurve(points),AXIS)
def path_on(surface,uv):
    mk=BRepBuilderAPI_MakeEdge(bez2(uv),surface); assert mk.IsDone()
    edge=mk.Edge(); assert BRepLib.BuildCurves3d_s(edge,1e-7)
    return edge
def patch(surface):
    # One selectable surface per petal from one adjoining notch to the next.
    a,m,b = pi/4,pi/2,3*pi/4
    depth=.427
    heights=[0.,.015*depth,.56*depth,depth]
    us=[0.,.102,.77,1.]
    rising=[(m+(b-m)*t,v) for t,v in zip(us,heights)]
    falling=[(2*m-u,v) for u,v in reversed(rising)]
    paths=[falling,rising,[(b,depth),(b,1)],[(b,1),(a,1)],[(a,1),(a,depth)]]
    edges=[path_on(surface,line) for line in paths]
    wire=BRepBuilderAPI_MakeWire()
    for ed in edges:wire.Add(ed)
    assert wire.IsDone()
    mk=BRepBuilderAPI_MakeFace(surface,wire.Wire(),True);assert mk.IsDone()
    return cad.Face(mk.Face()),[cad.Edge(ed) for ed in edges[:2]],cad.Edge(edges[3])
def petal_shell(profile, wall):
    (outer,oe,ot),(inner,ie,it)=[patch(meridian(profile, z)) for z in (0,wall)]
    base=[outer,inner,cad.Face.make_surface_from_curves(ot,it)]
    base.extend(cad.Face.make_surface_from_curves(a,b) for a,b in zip(oe,ie))
    sewing=BRepBuilderAPI_Sewing(1e-5)
    for k in range(4):
        for f in base:sewing.Add(f.rotate(cad.Axis.Z,90*k).wrapped)
    sewing.Perform()
    assert sewing.NbFreeEdges()==0,('free',sewing.NbFreeEdges())
    solid=cad.Solid(cad.Shell(TopoDS.Shell_s(sewing.SewedShape())))
    assert len(solid.faces())==20
    return solid
