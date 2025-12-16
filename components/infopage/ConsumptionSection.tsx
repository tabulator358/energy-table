"use client";

import { deviceConsumption, monthlyConsumption } from "@/data/energyData";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const COLORS = ['#3b82f6', '#60a5fa', '#93c5fd', '#cbd5e1', '#e5e7eb', '#f3f4f6', '#f9fafb', '#fef3c7', '#fde68a', '#fcd34d', '#fbbf24', '#f59e0b'];

export default function ConsumptionSection() {
  const chartData = monthlyConsumption.map((item, index) => ({
    name: item.month,
    value: item.value,
    color: COLORS[index % COLORS.length]
  }));

  return (
    <section className="bg-white p-8 mb-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">2/ Spotřeba v domácnosti</h2>
      
      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Spotřeba zařízení</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border-2 border-gray-900">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Zařízení / úkon</th>
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Za období</th>
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Spotřeba (kWh)</th>
                  <th className="border-2 border-gray-900 py-4 px-5 text-left font-bold">Cena (Kč)</th>
                </tr>
              </thead>
              <tbody>
                {deviceConsumption.map((device, index) => (
                  <tr key={index} className="hover:bg-gray-50 border-b-2 border-gray-300">
                    <td className="border-2 border-gray-300 py-3 px-5 font-medium text-gray-900">{device.device}</td>
                    <td className="border-2 border-gray-300 py-3 px-5 text-gray-700">{device.period}</td>
                    <td className="border-2 border-gray-300 py-3 px-5 text-gray-700">{device.consumption}</td>
                    <td className="border-2 border-gray-300 py-3 px-5 text-gray-700 font-medium">{device.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Sprchování</h3>
          <p className="text-gray-700 mb-2">
            <strong>5 minut sprchování = 2 kWh</strong>
          </p>
          <p className="text-gray-600 text-sm">
            • Perlátory na kohoutky + úsporná sprchová hlavice
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Topení</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Plyn stojí odhadem cca 1/4 → (ETS2 asi 20 %)</li>
            <li>Tepelné čerpadlo účinnost: 10° → 6; 40° → 1.3; v zimě cca 2,5 může být</li>
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Měsíční podíl na roční spotřebě</h3>
          <div className="grid md:grid-cols-2 gap-8 mb-6">
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number, name: string) => [
                      `${value}%`,
                      name
                    ]}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #ccc',
                      borderRadius: '4px',
                      padding: '8px'
                    }}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36}
                    formatter={(value: string) => value}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border-2 border-gray-900">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Měsíc</th>
                    <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Podíl na roční spotřebě</th>
                    <th className="border-2 border-gray-900 py-3 px-4 text-left font-bold">Co běží?</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyConsumption.map((month, index) => (
                    <tr key={index} className="hover:bg-gray-50 border-b-2 border-gray-300">
                      <td className="border-2 border-gray-300 py-3 px-4 font-medium text-gray-900">{month.month}</td>
                      <td className="border-2 border-gray-300 py-3 px-4 text-gray-700 font-semibold">{month.share}</td>
                      <td className="border-2 border-gray-300 py-3 px-4 text-sm text-gray-700">{month.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Topení pocitově</h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li><strong>Teplota vzduchu</strong> - to je asi jasné</li>
            <li><strong>Teplota povrchů</strong> - sálavé teplo/zima (ta nesálá, ale asi to tak působí - je dobré dávat teplé povrchy, koberce)</li>
            <li><strong>Vlhkost</strong> - Optimální vlhkost (40–55 %) - odpařující se pot ochlazuje</li>
            <li><strong>Proudění vzduchu</strong> - tělo má 36 °C a okolí ho pořád ochlazuje, jde jen o to, aby neochlazovalo moc</li>
            <li><strong>Podlaha</strong> - přímý kontakt - vzduch je v podstatě izolant a má malou tepelnou kapacitu, kontakt s věcmi ochlazuje → koberec/podlahové topení</li>
            <li><strong>Oblečení</strong> - to je asi jasné.</li>
          </ol>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Tepelné ztráty</h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Čím vyšší teplota, tím vyšší ztráty</li>
            <li>Grafy chladnutí bytu trochu ukázat</li>
            <li><strong>A/ skrz stěny</strong> - s tím se nic neudělá</li>
            <li><strong>B/ větrání</strong> - digestoř (hodina cca 4 kWh při rozdílu 20 °C)</li>
          </ol>
          <p className="mt-4 text-gray-700">
            <strong>Velikost kotle</strong> - důležité pro správné dimenzování
          </p>
          <p className="mt-2 text-gray-700">
            <strong>Termostatická baterie</strong> → Nastavte bojler na 65 °C až max. 70 °C.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Termostat</h3>
          <ul className="list-disc list-inside space-y-3 text-gray-700">
            <li><strong>Jak funguje:</strong> Termostat měří teplotu vzduchu v místnosti. Když teplota klesne pod nastavenou hodnotu, zapne topení. Když dosáhne požadované teploty, vypne ho. Je to automatický regulátor, který udržuje konstantní teplotu.</li>
            <li><strong>Proč je blbost větrat, když je ti vedro:</strong> Větráním vpustíte horký venkovní vzduch dovnitř. Pokud je venku tepleji než uvnitř, místnost se ještě více zahřeje. Navíc termostat, když zjistí vyšší teplotu, může zapnout chlazení (pokud máte klimatizaci), což spotřebuje ještě více energie. Větrání má smysl jen když je venku chladněji než uvnitř.</li>
            <li><strong>Proč by každý měl vědět, jak má nastavené termostaty a časovače:</strong> Špatně nastavený termostat může zbytečně topit/chladit, když nikdo není doma, nebo naopak netopit/chladit, když je potřeba. Časovače umožňují automaticky snížit teplotu v noci nebo když jste v práci. Znalost nastavení = kontrola nad spotřebou a účty. Bez toho platíte za energii, kterou nepotřebujete.</li>
            <li><strong>Hlavní důvod, proč je blbost větrat při vedru:</strong> Fyzika je jednoduchá - teplo proudí z teplejšího místa do chladnějšího. Pokud větráte při 35 °C venku a máte uvnitř 25 °C, přivedete si horký vzduch dovnitř. Místnost se zahřeje, termostat to zjistí a začne chladit (pokud máte klimatizaci), což stojí peníze. Mnohem efektivnější je zavřít okna, zatáhnout žaluzie a nechat místnost v chladu. Větrejte ráno nebo večer, když je venku chladněji.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

