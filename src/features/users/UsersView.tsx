"use client";

import {
  Trash2,
  Edit,
  UserPlus,
  X,
  Mail,
  User as UserIcon,
} from "lucide-react";
import { useUsersViewModel } from "@/src/features/users/UsersViewModel";
import Sidebar from "@/src/components/organisms/Sidebar";
import DashboardLayout from "@/src/components/templates/DashboardLayout";

export default function UsersView() {
  const vm = useUsersViewModel();

  return (
    <DashboardLayout sidebar={<Sidebar />}>
      <div className="space-y-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Gestão de Usuários
            </h1>
            <p className="text-slate-500 font-medium">
              Controle de acessos do sistema
            </p>
          </div>
          <button
            onClick={() => vm.handleOpenModal()}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl flex items-center gap-2 transition-all shadow-lg shadow-emerald-200 font-bold active:scale-95"
          >
            <UserPlus size={20} /> Novo Usuário
          </button>
        </div>

        {/* Tabela */}
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-50 text-slate-400 text-[11px] uppercase font-bold tracking-[0.1em]">
                  <th className="px-8 py-6">Nome</th>
                  <th className="px-8 py-6">E-mail</th>
                  <th className="px-8 py-6">Status</th>
                  <th className="px-8 py-6 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {vm.users.map((user) => (
                  <tr
                    key={user.id}
                    className="group hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-8 py-5 font-bold text-slate-800">
                      {user.name}
                    </td>
                    <td className="px-8 py-5 text-slate-500 font-medium">
                      {user.email}
                    </td>
                    <td className="px-8 py-5">
                      <span
                        className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          user.status === "Ativo"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-amber-50 text-amber-600"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => vm.handleOpenModal(user)}
                          className="p-2.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => vm.handleDelete(user.id)}
                          className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {vm.isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[40px] w-full max-w-md overflow-hidden shadow-2xl border border-white animate-in fade-in zoom-in duration-200">
            <div className="px-10 pt-10 pb-6 flex justify-between items-center">
              <h2 className="text-2xl font-black text-slate-900">
                {vm.currentUser ? "Editar Usuário" : "Novo Usuário"}
              </h2>
              <button
                onClick={() => vm.setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:bg-slate-100 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={vm.handleSave} className="px-10 pb-10 space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase ml-1">
                  Nome Completo
                </label>
                <div className="relative">
                  <UserIcon
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />
                  <input
                    required
                    value={vm.formData.name}
                    onChange={(e) =>
                      vm.setFormData({ ...vm.formData, name: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 font-semibold outline-none"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase ml-1">
                  E-mail Profissional
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />
                  <input
                    required
                    type="email"
                    value={vm.formData.email}
                    onChange={(e) =>
                      vm.setFormData({ ...vm.formData, email: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-600/20 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase ml-1">
                  Status
                </label>
                <select
                  value={vm.formData.status}
                  onChange={(e) =>
                    vm.setFormData({ ...vm.formData, status: e.target.value })
                  }
                  className="w-full px-4 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 font-bold focus:ring-2 focus:ring-emerald-600/20 outline-none transition-all appearance-none"
                >
                  <option value="Ativo">Ativo</option>
                  <option value="Pendente">Pendente</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-700 shadow-lg shadow-emerald-100 mt-4"
              >
                {vm.currentUser ? "Salvar Alterações" : "Criar Usuário"}
              </button>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
