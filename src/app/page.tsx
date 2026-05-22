"use client";

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { StatsDashboard } from '@/components/StatsDashboard';
import { ModalForm } from '@/components/ModalForm';
import { DonationForm } from '@/components/DonationForm';
import { HistoryTables } from '@/components/HistoryTables';
import { ActionPanel } from '@/components/ActionPanel';
import { MonthlyChart } from '@/components/MonthlyChart';
import { useDonationStore } from '@/hooks/useDonationStore';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const { fetchData, setDarkMode, isLoading } = useDonationStore();

  useEffect(() => {
    setMounted(true);
    fetchData();

    if (typeof window !== 'undefined') {
      const storedTheme = localStorage.getItem('theme');
      if (storedTheme === 'dark') {
        setDarkMode(true);
        document.documentElement.classList.add('dark');
      }
    }
  }, [fetchData, setDarkMode]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8 relative">
        
        {isLoading && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-xl h-[500px] mt-8">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
          </div>
        )}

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
