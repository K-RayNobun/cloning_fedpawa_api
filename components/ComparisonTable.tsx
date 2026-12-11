import Link from "next/link";

interface ComparisonTableProps {
  headers: { service: string; pourQui: string; delai: string; livrable: string };
  rows: Array<{ service: string; pourQui: string; delai: string; livrable: string }>;
}

export default function ComparisonTable({ headers, rows }: ComparisonTableProps) {
  return (
    <div className="compare-wrap">
      <table className="compare-table">
        <thead>
          <tr>
            <th scope="col">{headers.service}</th>
            <th scope="col">{headers.pourQui}</th>
            <th scope="col">{headers.delai}</th>
            <th scope="col">{headers.livrable}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.service}>
              <th scope="row">{r.service}</th>
              <td data-label={headers.pourQui}>{r.pourQui}</td>
              <td data-label={headers.delai}>{r.delai}</td>
              <td data-label={headers.livrable}>{r.livrable}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}