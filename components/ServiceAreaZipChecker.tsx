'use client';

import { useEffect, useState } from 'react';
import { ZipChecker } from './ZipChecker';

export function ServiceAreaZipChecker() {
  const [zip, setZip] = useState('');

  useEffect(() => {
    setZip(new URLSearchParams(window.location.search).get('zip') ?? '');
  }, []);

  return <ZipChecker key={zip} compact initialZip={zip} />;
}
