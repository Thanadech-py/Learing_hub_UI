import MomentAboutPoint2DViz from './MomentAboutPoint2DViz.jsx';
import {
  ParticleEquilibrium2DViz,
  Vector3DProjectionViz,
  EquivalentSystemViz,
  BeamSupportMatrixViz,
  Plate3SupportViz,
  TrussJointViz,
} from './StaticsLabs.jsx';
import {
  ParticlePathViz,
  RigidBodyPlaneViz,
  PolarKineticsViz,
  RollingDiskViz,
} from './DynamicsLabs.jsx';

const engineeringMechanicsVizMap = {
  // Statics (01–07)
  '2d-particles': ParticleEquilibrium2DViz,
  '3d-vectors-equilibrium': Vector3DProjectionViz,
  'moments-point-axis': MomentAboutPoint2DViz,
  'couples-equivalent-systems': EquivalentSystemViz,
  '2d-rigid-equilibrium': BeamSupportMatrixViz,
  '3d-rigid-equilibrium': Plate3SupportViz,
  'trusses-frames-machines': TrussJointViz,
  // Dynamics (08–11)
  'particle-kinematics': ParticlePathViz,
  'rigid-body-kinematics': RigidBodyPlaneViz,
  'particle-kinetics': PolarKineticsViz,
  'planar-rigid-kinetics': RollingDiskViz,
};

export function getEngineeringMechanicsVisualization(topicId) {
  return engineeringMechanicsVizMap[topicId] || null;
}

export default engineeringMechanicsVizMap;
