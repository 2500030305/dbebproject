import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import axios from "axios";

import {
  Search,
  Plus,
  Download,
  Edit2,
  Trash2,
  X,
  ChevronLeft,
  ChevronRight,
  Package
} from 'lucide-react';

const STATUS_COLORS = {
  'In Stock': { bg: 'rgba(0,255,136,0.1)', text: '#00ff88', border: 'rgba(0,255,136,0.2)' },
  'Low Stock': { bg: 'rgba(255,238,0,0.1)', text: '#ffee00', border: 'rgba(255,238,0,0.2)' },
  'Out of Stock': { bg: 'rgba(255,68,68,0.1)', text: '#ff4444', border: 'rgba(255,68,68,0.2)' },
  'Overstock': { bg: 'rgba(139,0,255,0.1)', text: '#a855f7', border: 'rgba(139,0,255,0.2)' },
};

const CATEGORIES = ['All', 'Electronics', 'Industrial', 'Energy', 'Materials', 'Medical', 'Hardware'];
const STATUSES = ['All', 'In Stock', 'Low Stock', 'Out of Stock', 'Overstock'];

const PER_PAGE = 8;

export default function AdminInventory() {

  const [items, setItems] = useState([]);

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);

  // ✅ FASTAPI CONNECTION ONLY
  useEffect(() => {
    axios.get("http://localhost:8000/products")
      .then(res => {
        setItems(res.data);
      })
      .catch(err => {
        console.log("Error fetching inventory:", err);
      });
  }, []);

  const filtered = items.filter(p => {
    const matchSearch =
      (p.name || "").toLowerCase().includes(search.toLowerCase());

    const matchCat = catFilter === 'All' || p.category === catFilter;
    const matchStatus = statusFilter === 'All' || p.status === statusFilter;

    return matchSearch && matchCat && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const handleAdd = (product) => {
    setItems(prev => [
      { ...product, id: Date.now() },
      ...prev
    ]);
    toast.success("Product added");
  };

  const handleEdit = (product) => {
    setItems(prev =>
      prev.map(p => p.id === product.id ? product : p)
    );
    toast.success("Updated");
  };

  const handleDelete = (id) => {
    setItems(prev => prev.filter(p => p.id !== id));
    toast.success("Deleted");
  };

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Inventory</h1>

        <button
          onClick={() => setModal({ type: 'add' })}
          className="px-4 py-2 bg-cyan-500 text-black rounded"
        >
          <Plus className="w-4 h-4 inline mr-1" />
          Add Product
        </button>
      </div>

      {/* Search */}
      <input
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 w-full"
      />

      {/* Table */}
      <div>
        {paged.map((p, i) => (
          <div key={i} className="border p-3 my-2">
            <h3>{p.name}</h3>
            <p>{p.price}</p>

            <button onClick={() => handleDelete(p.id)}>
              <Trash2 />
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}