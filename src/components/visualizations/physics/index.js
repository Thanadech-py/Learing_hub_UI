import UnitsMeasurementViz from './UnitsMeasurementViz.jsx';
import KinematicsViz from './KinematicsViz.jsx';
import NewtonsLawsViz from './NewtonsLawsViz.jsx';
import WorkEnergyViz from './WorkEnergyViz.jsx';
import MomentumViz from './MomentumViz.jsx';
import CircularMotionViz from './CircularMotionViz.jsx';
import ElasticityViz from './ElasticityViz.jsx';
import OscillationsViz from './OscillationsViz.jsx';
import WavesViz from './WavesViz.jsx';
import ThermodynamicsViz from './ThermodynamicsViz.jsx';
import FluidMechanicsViz from './FluidMechanicsViz.jsx';
import SoundWavesViz from './SoundWavesViz.jsx';

import { ChargeForce, Field, Potential, Capacitors } from './midterm/Electrostatics.jsx';
import { Wire, Lorentz, Induction } from './midterm/Magnetism.jsx';
import { RL, AC, Circuits } from './midterm/Circuits.jsx';

const midtermLabs = {
  'charge-force': ChargeForce,
  'electric-field': Field,
  potential: Potential,
  capacitors: Capacitors,
  'magnetic-field': Wire,
  'lorentz-force': Lorentz,
  induction: Induction,
  inductance: RL,
  'alternating-current': AC,
  'basic-circuits': Circuits,
};

const physicsVizMap = {
  'units-and-measurement': UnitsMeasurementViz,
  kinematics: KinematicsViz,
  'newtons-laws': NewtonsLawsViz,
  'work-and-energy': WorkEnergyViz,
  momentum: MomentumViz,
  'circular-motion': CircularMotionViz,
  elasticity: ElasticityViz,
  oscillations: OscillationsViz,
  waves: WavesViz,
  'sound-waves': SoundWavesViz,
  'wave-foundations': WavesViz,
  'fluid-mechanics': FluidMechanicsViz,
  thermodynamics: ThermodynamicsViz,
};

export function getPhysicsVisualization(topicId, subTopicId) {
  if (topicId === 'midterm') return midtermLabs[subTopicId] || ChargeForce;
  if (topicId === 'waves' && subTopicId === 'sound-waves') {
    return SoundWavesViz;
  }
  if (subTopicId && physicsVizMap[subTopicId]) {
    return physicsVizMap[subTopicId];
  }
  return physicsVizMap[topicId] || null;
}

export default physicsVizMap;
