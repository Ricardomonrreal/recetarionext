import React from 'react';
import DetalleClient from './DetalleClient';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
    { id: '4' },
    { id: '5' },
    { id: '6' },
  ];
}

export default async function DetallePage({ params }: PageProps) {
  const resolvedParams = await params;
  return <DetalleClient id={resolvedParams.id} />;
}
