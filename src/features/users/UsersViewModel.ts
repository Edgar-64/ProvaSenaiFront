import { useState, useEffect } from "react";
import { User } from "./UsersModel";

export function useUsersViewModel() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    status: "Ativo",
  });

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    setLoading(true);
    try {
      // Ajuste o IP se estiver no emulador Android (10.0.2.2)
      const response = await fetch("http://localhost:3001/users");
      const data = await response.json();
      
      const mapped = data.slice(0, 5).map((u: any) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        status: Math.random() > 0.5 ? "Ativo" : "Inativo",
      }));
      setUsers(mapped);
    } catch (error) {
      console.error("Erro ao buscar usuários:", error);
    } finally {
      setLoading(false);
    }
  }

  const handleOpenModal = (user: User | null = null) => {
    if (user) {
      setCurrentUser(user);
      setFormData({ name: user.name, email: user.email, status: user.status });
    } else {
      setCurrentUser(null);
      setFormData({ name: "", email: "", status: "Ativo" });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentUser) {
      setUsers(prev => prev.map((u) => (u.id === currentUser.id ? { ...u, ...formData } : u)));
    } else {
      const newUser = { id: Date.now(), ...formData };
      setUsers(prev => [newUser, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: number) => {
    if (confirm("Deseja excluir este usuário?")) {
      setUsers(prev => prev.filter((u) => u.id !== id));
    }
  };

  return {
    users,
    loading,
    isModalOpen,
    currentUser,
    formData,
    setFormData,
    setIsModalOpen,
    handleOpenModal,
    handleSave,
    handleDelete,
  };
}