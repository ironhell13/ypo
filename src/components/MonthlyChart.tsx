import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { useDonationStore } from '@/hooks/useDonationStore';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function MonthlyChart() {
  const { donations } = useDonationStore();

  const chartData = useMemo(() => {
    const monthlyData: Record<string, number> = {};

    donations.forEach(d => {
      const monthYear = format(parseISO(d.date), 'MMM yyyy', { locale: id });
      monthlyData[monthYear] = (monthlyData[monthYear] || 0) + d.amount;
    });

    return Object.entries(monthlyData).map(([name, total]) => ({
      name,
      total
    })).sort((a, b) => {
      // Very basic sort, assuming names are unique strings. Date sort would require parsing the string back.
      // But for a simple dashboard, chronological order can be approximated if the original array is sorted or if we parse back.
      // We will parse back for accurate sorting.
      const dateA = new Date(`1 ${a.name}`).getTime();
      const dateB = new Date(`1 ${b.name}`).getTime();
      return dateA - dateB;
    });
  }, [donations]);

  if (chartData.length === 0) return null;

  return (
    <Card className="col-span-full border-border">
      <CardHeader>
        <CardTitle>Grafik Donasi Bulanan</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" opacity={0.5} />
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#71717a', fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                tickFormatter={(value) => `Rp ${value.toLocaleString('id-ID')}`}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#71717a', fontSize: 12 }}
                width={100}
              />
              <Tooltip 
                formatter={(value: any) => [`Rp ${Number(value).toLocaleString('id-ID')}`, 'Total Donasi']}
                contentStyle={{ borderRadius: '12px', borderColor: '#e4e4e7', backgroundColor: 'rgba(255,255,255,0.9)', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="total" fill="#4f46e5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
