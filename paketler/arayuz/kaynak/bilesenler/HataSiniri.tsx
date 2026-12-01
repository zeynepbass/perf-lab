import { Component, type ReactNode } from 'react';
import { Dugme } from './Dugme';
import { DurumIletisi } from './DurumIletisi';

type HataSiniriOzellikleri = { children: ReactNode };
type HataSiniriDurumu = { basarisiz: boolean };

export class HataSiniri extends Component<HataSiniriOzellikleri, HataSiniriDurumu> {
  override state: HataSiniriDurumu = { basarisiz: false };

  static getDerivedStateFromError(): HataSiniriDurumu {
    return { basarisiz: true };
  }

  private readonly yenidenDene = () => this.setState({ basarisiz: false });

  override render() {
    if (!this.state.basarisiz) return this.props.children;
    return (
      <DurumIletisi
        ton="hata"
        baslik="Bu bölüm çalışırken durdu"
        aciklama="Beklenmeyen bir hata oluştu. Yeniden denediğinde bölüm baştan kurulur."
        eylem={<Dugme onClick={this.yenidenDene}>Yeniden dene</Dugme>}
      />
    );
  }
}
