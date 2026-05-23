import React from 'react';
import { capsuleMockData } from './mockData';
import { Capsule } from './types';
import { CapsuleListPage } from './CapsuleListPage';
import { CapsuleDetailPage } from './CapsuleDetailPage';

export function CapsulesView() {
  const [selected, setSelected] = React.useState<Capsule | null>(null);

  if (selected) {
    return <CapsuleDetailPage capsule={selected} onBack={() => setSelected(null)} />;
  }

  return <CapsuleListPage capsules={capsuleMockData} onOpenCapsule={setSelected} />;
}
