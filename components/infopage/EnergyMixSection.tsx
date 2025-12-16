"use client";

import { energyMix, priceDevelopment } from "@/data/energyData";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";

const COLORS = ['#3b82f6', '#6b7280', '#10b981', '#f59e0b'];

export default function EnergyMixSection() {
  const chartData = energyMix.map((source) => ({
    name: source.name,
    value: source.share,
    trend: source.trend
  }));

  return (
    <section className="bg-white p-8 mb-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">3/ Energetika</h2>
      
      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Energetický mix ČR (nejméně zelený v EU)</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(1) : 0}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div>
              <table className="w-full border-collapse border-2 border-gray-900">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Zdroj energie</th>
                    <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Podíl (%)</th>
                    <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {energyMix.map((source, index) => (
                    <tr key={index} className="hover:bg-gray-50 border-b-2 border-gray-300">
                      <td className="border-2 border-gray-300 py-3 px-5 font-medium text-gray-900">{source.name}</td>
                      <td className="border-2 border-gray-300 py-3 px-5 text-gray-700 font-semibold">{source.share} %</td>
                      <td className="border-2 border-gray-300 py-3 px-5 text-sm text-gray-700">{source.trend}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
          <p className="text-gray-700 mb-2">
            <strong>Absurdita:</strong> Lidé, kteří si stěžují na zákaz uhlí 2035, zároveň absurdita lidí, kteří ten zákaz prosadili... → uhlí skončí v elektrárnách mnohem dříve
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-3">Tržní ceny</h3>
          <p className="text-gray-700 mb-4">
            Tržní ceny jsou nejlepší způsob, jak alokovat vzácné zdroje
          </p>
          <div className="mb-6">
            <h4 className="text-xl font-semibold text-gray-700 mb-4">Vývoj cen během dne (CZK/MWh)</h4>
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={priceDevelopment} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="hour" 
                    label={{ value: "Hodina", position: "insideBottom", offset: -5 }}
                    tickFormatter={(value) => `${value}:00`}
                  />
                  <YAxis 
                    label={{ value: "Cena (Kč/MWh)", angle: -90, position: "insideLeft" }}
                  />
                  <Tooltip 
                    formatter={(value: number) => `${value.toLocaleString("cs-CZ")} Kč/MWh`}
                    labelFormatter={(label) => `Hodina: ${label}:00`}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="zima_CZK" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Zima (Kč/MWh)"
                    dot={{ r: 3 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="leto_CZK" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="Léto (Kč/MWh)"
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-3">Povolenky ETS 1 a 2</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Fungují tak, že cílují 0 emisí v roce 2050 → geniální systém pro dosažení tohoto cíle. Lepší než arbitrárně stanovovat výši uhlíkové daně.</li>
            <li>Problém je v tom, že cíl 0 v roce 2050 je také arbitrární, takže tak.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

