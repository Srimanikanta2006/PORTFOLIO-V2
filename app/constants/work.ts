import * as THREE from "three";
import { WorkTimelinePoint } from "../types";

export const WORK_TIMELINE: WorkTimelinePoint[] = [
  {
    point: new THREE.Vector3(0, 0, 0),
    year: '2024 - 2028',
    title: 'Ramaiah Institute of Technology',
    subtitle: 'B.E. Information Science & Engineering | CGPA 9.13',
    position: 'right',
  },
  {
    point: new THREE.Vector3(-4, -4, -3),
    year: '2024 - PRESENT',
    title: 'MUKTI Open Source & Cybersecurity Club',
    subtitle: 'Core Team Member',
    position: 'left',
  },
  {
    point: new THREE.Vector3(-3, -1, -6),
    year: '2024',
    title: 'Whackiest 24-Hour Hackathon',
    subtitle: 'Top 20 Teams',
    position: 'left',
  },
  {
    point: new THREE.Vector3(0, -1, -10),
    year: '2024',
    title: 'MSRIT Technical Fest',
    subtitle: '2x Prize Winner',
    position: 'left',
  },
  {
    point: new THREE.Vector3(1, 1, -12),
    year: 'CERTIFICATION',
    title: 'DeepLearning.AI',
    subtitle: 'ChatGPT Prompt Engineering',
    position: 'right',
  }
]