import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectById } from '@/lib/projects';
import type { Project } from '@/lib/projects';

type Props = {
  params: Promise<{ id: string }>;
};

const statusColors: Record<Project['status'], string> = {
  Aktif: 'bg-green-100 text-green-700',
  Geliştirme: 'bg-blue-100 text-blue-700',
  Planlama: 'bg-yellow-100 text-yellow-700',
};

// Yeni Next sürümünde params artık asenkron, o yüzden metadata'yı düzeltmek için await ekledim.
export async function generateMetadata({ params }: Props) {
  const { id } = await params; // await ile id'yi çözümledim.
  const project = getProjectById(id);

  if (!project) {
    return {
      title: 'Proje Bulunamadı | Aveny',
    };
  }

  return {
    title: `${project.name} | Aveny`,
    description: `${project.name} projesine ait detay bilgileri`,
  };
}

// Sayfayı async yaptım ki params'ı bekleyebilelim. Sabit '1' id'sini de kaldırıp dinamik yaptım.
export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params; // id'yi aldım.
  const project = getProjectById(id);

  // Olmayan ID girilirse adam akıllı 404 versin diye notFound ekledim.
  if (!project) {
    notFound();
  }


  return (
    <div>
      <Link
        href="/projects"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-8"
      >
        ← Projelere Dön
      </Link>

      <div className="rounded-2xl border border-gray-200 bg-white p-8">
        <div className="flex items-start justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[project.status]}`}
          >
            {project.status}
          </span>
        </div>

        <p className="text-gray-600 mb-8 leading-relaxed">
          {project.description}
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-gray-50 px-5 py-4">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">
              Müşteri
            </p>
            <p className="font-semibold text-gray-900">{project.client}</p>
          </div>
          <div className="rounded-xl bg-gray-50 px-5 py-4">
            <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">
              Durum
            </p>
            <p className="font-semibold text-gray-900">{project.status}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

