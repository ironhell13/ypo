"use client";

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { StatsDashboard } from '@/components/StatsDashboard';
import { ModalForm } from '@/components/ModalForm';
import { DonationForm } from '@/components/DonationForm';
import { HistoryTables } from '@/components/HistoryTables';
import { ActionPanel } from '@/components/ActionPanel';
import { MonthlyChart } from '@/components/MonthlyChart';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Avoid hydration mismatch for Zustand with LocalStorage

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        
        <StatsDashboard />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ModalForm />
          <DonationForm />
        </div>

        <MonthlyChart />

        <HistoryTables />

        <ActionPanel />
        
      </main>

      <footer className="text-center py-6 text-muted-foreground text-sm">
        &copy; {new Date().getFullYear()} Yayasan Peduli Ogut (YPO) - Internal Dashboard
      </footer>
    </div>
  );
}
