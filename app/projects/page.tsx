import Link from 'next/link';
import { getAllProjects } from '@/lib/projects';
import type { Project } from '@/lib/projects';

export const metadata = {
  title: 'Projeler | Aveny',
};

const statusColors: Record<Project['status'], string> = {
  Aktif: 'bg-green-100 text-green-700',
  Geliştirme: 'bg-blue-100 text-blue-700',
  Planlama: 'bg-yellow-100 text-yellow-700',
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Projeler</h1>
        <p className="mt-1 text-gray-500">
          {projects.length} proje listeleniyor
        </p>
      </div>

      <div className="grid gap-4">
        {projects.length > 0 ? (//Burda mantık hatası vardı onu düzelttim. (length <= 0 --> length > 0)
          projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white px-6 py-5 hover:border-indigo-300 hover:shadow-sm transition-all"
            >
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {project.name}
                </p>
                <p className="mt-0.5 text-sm text-gray-500">{project.client}</p>
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[project.status]}`}
                >
                  {project.status}
                </span>
                <span className="text-gray-300 group-hover:text-indigo-400 transition-colors">
                  →
                </span>
              </div>
            </Link>
          ))
        ) : (
          <div className="rounded-xl border border-gray-200 bg-white px-6 py-5 text-center">
            <p className="text-gray-500">Henüz proje bulunmamaktadır.</p>
          </div>
        )}
      </div>
    </div>
  );
}

