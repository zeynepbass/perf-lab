import {
  formatCompactCurrency,
  formatCurrency,
  formatInteger,
  type GroupingReport,
} from '@perf-lab/data';
import { BarList, Histogram, Panel } from '@perf-lab/ui';

const columnStyles = 'px-(--cell-x) py-(--cell-y) text-right';

export function GroupingResult({ report }: { report: GroupingReport }) {
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="Grup toplamları" note={`${formatInteger(report.sampleSize)} sipariş`}>
          <BarList
            data={report.groups.map(({ id, label, total }) => ({ id, label, value: total }))}
            formatValue={formatCompactCurrency}
            label="Grup toplamları"
          />
        </Panel>
        <Panel title="Sipariş tutarı dağılımı" note="son kutu %5 uç değeri toplar">
          <Histogram
            bins={report.distribution}
            formatEdge={formatCompactCurrency}
            label="Sipariş tutarı dağılımı"
          />
        </Panel>
      </div>
      <Panel title="İstatistik" note={`%95 güven aralığı, ${report.resamples} tekrar`} flush>
        <div
          role="region"
          aria-label="Grup istatistikleri"
          tabIndex={0}
          className="overflow-x-auto"
        >
          <table className="w-full min-w-[52rem] text-sm">
            <thead className="caption border-b border-line bg-raised">
              <tr>
                <th scope="col" className="px-(--cell-x) py-2 text-left font-normal">
                  grup
                </th>
                {['adet', 'ortalama', 'medyan', 'p95', 'sapma', 'güven aralığı'].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-(--cell-x) py-2 text-right font-normal"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="readout">
              {report.groups.map((group) => (
                <tr key={group.id} className="border-b border-line last:border-b-0 hover:bg-raised">
                  <th
                    scope="row"
                    className="px-(--cell-x) py-(--cell-y) text-left font-sans font-medium"
                  >
                    {group.label}
                  </th>
                  <td className={columnStyles}>{formatInteger(group.count)}</td>
                  <td className={columnStyles}>{formatCurrency(group.mean)}</td>
                  <td className={columnStyles}>{formatCurrency(group.median)}</td>
                  <td className={columnStyles}>{formatCurrency(group.p95)}</td>
                  <td className={columnStyles}>{formatCurrency(group.deviation)}</td>
                  <td className={columnStyles}>
                    {formatCurrency(group.confidence[0])} – {formatCurrency(group.confidence[1])}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
