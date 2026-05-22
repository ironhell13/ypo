import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { useDonationStore } from '@/hooks/useDonationStore';
import { formatRupiah } from '@/lib/utils';
import { Wallet, CheckCircle2, Users, HandCoins } from 'lucide-react';

export function StatsDashboard() {
  const { modals, donations } = useDonationStore();

  const totalModalInput = modals.reduce((sum, m) => sum + m.amount, 0);
  const totalDonasiDariModal = donations
    .filter((d) => d.source === 'modal')
    .reduce((sum, d) => sum + d.amount, 0);
  
  const sisaModal = totalModalInput - totalDonasiDariModal;
  const totalDonasiTersalurkan = donations.reduce((sum, d) => sum + d.amount, 0);
  
  const uniqueDonors = new Set(donations.map(d => d.name.toLowerCase().trim())).size;
  
  const totalDonasiLangsung = donations
    .filter((d) => d.source === 'langsung')
    .reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Modal Tersedia
          </CardTitle>
          <div className="bg-emerald-100 dark:bg-emerald-900/30 p-2 rounded-lg">
            <Wallet className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {formatRupiah(sisaModal)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Sisa dari total Rp {totalModalInput.toLocaleString('id-ID')}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Donasi Tersalurkan
          </CardTitle>
          <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
            <CheckCircle2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {formatRupiah(totalDonasiTersalurkan)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Akumulasi seluruh donasi
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Donatur
          </CardTitle>
          <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg">
            <Users className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {uniqueDonors}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Jumlah orang berdonasi
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Donasi Langsung
          </CardTitle>
          <div className="bg-amber-100 dark:bg-amber-900/30 p-2 rounded-lg">
            <HandCoins className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {formatRupiah(totalDonasiLangsung)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Tanpa menggunakan modal
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
