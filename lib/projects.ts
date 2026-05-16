export type Project = {
  id: string;
  name: string;
  description: string;
  status: 'Aktif' | 'Geliştirme' | 'Planlama';
  client: string;
};

const projects: Project[] = [
  {
    id: '1',
    name: 'Kargo Takip Sistemi',
    description:
      'Lojistik firmaları için gerçek zamanlı kargo ve teslimat takip platformu.',
    status: 'Aktif',
    client: 'FastLine Lojistik',
  },
  {
    id: '2',
    name: 'Randevu Pro',
    description:
      'Klinik ve muayenehaneler için online randevu ve hasta yönetim sistemi.',
    status: 'Geliştirme',
    client: 'MedCore Sağlık',
  },
  {
    id: '3',
    name: 'StokPanel',
    description:
      'Küçük ve orta ölçekli işletmeler için bulut tabanlı stok ve sipariş yönetimi.',
    status: 'Planlama',
    client: 'RetailX AŞ',
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectById(id: string): Project | null {
  return projects.find((p) => p.id === id) ?? null;
}
