
import React, { useContext, useEffect, useState } from 'react'
import { AdminContext } from '../../context/AdminContext'

const Pharmacy = () => {

    const {
        aToken,
        medicines,
        getAllMedicines,
        addMedicine,
        updateMedicine,
        deleteMedicine
    } = useContext(AdminContext)

    const initialForm = {
        name: '',
        category: '',
        description: '',
        price: '',
        quantity: '',
        lowStockLimit: 10,
        expiryDate: ''
    }

    const [formData, setFormData] = useState(initialForm)
    const [editingId, setEditingId] = useState(null)
    const [search, setSearch] = useState('')
    const [showForm, setShowForm] = useState(false)

    useEffect(() => {
        if (aToken) {
            getAllMedicines()
        }
    }, [aToken])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const medicineData = {
            ...formData,
            price: Number(formData.price),
            quantity: Number(formData.quantity),
            lowStockLimit: Number(formData.lowStockLimit)
        }

        let success

        if (editingId) {
            success = await updateMedicine({
                medicineId: editingId,
                ...medicineData
            })
        } else {
            success = await addMedicine(medicineData)
        }

        if (success) {
            setFormData(initialForm)
            setEditingId(null)
            setShowForm(false)
        }
    }

    const handleEdit = (medicine) => {
        setFormData({
            name: medicine.name,
            category: medicine.category,
            description: medicine.description,
            price: medicine.price,
            quantity: medicine.quantity,
            lowStockLimit: medicine.lowStockLimit,
            expiryDate: medicine.expiryDate?.split('T')[0]
        })

        setEditingId(medicine._id)
        setShowForm(true)
    }

    const handleDelete = async (medicineId) => {
        if (window.confirm('Are you sure you want to delete this medicine?')) {
            await deleteMedicine(medicineId)
        }
    }

    const filteredMedicines = medicines.filter(medicine =>
        medicine.name.toLowerCase().includes(search.toLowerCase()) ||
        medicine.category.toLowerCase().includes(search.toLowerCase())
    )

    const lowStockCount = medicines.filter(
        medicine => medicine.quantity <= medicine.lowStockLimit
    ).length

    const expiredCount = medicines.filter(
        medicine => new Date(medicine.expiryDate) < new Date()
    ).length

    const expiringSoonCount = medicines.filter(medicine => {
        const today = new Date()
        const expiry = new Date(medicine.expiryDate)
        const days = (expiry - today) / (1000 * 60 * 60 * 24)
        return days >= 0 && days <= 30
    }).length

    const getStockStatus = (medicine) => {
        if (medicine.quantity <= medicine.lowStockLimit) return 'Low Stock'
        return 'In Stock'
    }

    const getExpiryStatus = (medicine) => {
        if (new Date(medicine.expiryDate) < new Date()) return 'Expired'

        const days = (new Date(medicine.expiryDate) - new Date()) / (1000 * 60 * 60 * 24)

        if (days <= 30) return 'Expiring Soon'
        return 'Valid'
    }

    return (
        <div className="m-5 w-full max-h-[90vh] overflow-y-auto">

            <div className="flex flex-wrap justify-between items-center gap-3">
                <div>
                    <h1 className="text-xl font-semibold text-[#262626]">Pharmacy Management</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage your medicine inventory</p>
                </div>

                <button
                    onClick={() => {
                        setFormData(initialForm)
                        setEditingId(null)
                        setShowForm(!showForm)
                    }}
                    className="bg-primary text-white px-5 py-2.5 rounded text-sm"
                >
                    {showForm ? 'Close Form' : '+ Add Medicine'}
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">

                <div className="bg-white border rounded p-5">
                    <p className="text-sm text-gray-500">Total Medicines</p>
                    <h2 className="text-2xl font-semibold mt-2">{medicines.length}</h2>
                </div>

                <div className="bg-white border rounded p-5">
                    <p className="text-sm text-gray-500">Low Stock</p>
                    <h2 className="text-2xl font-semibold text-orange-500 mt-2">{lowStockCount}</h2>
                </div>

                <div className="bg-white border rounded p-5">
                    <p className="text-sm text-gray-500">Expired Medicines</p>
                    <h2 className="text-2xl font-semibold text-red-500 mt-2">{expiredCount}</h2>
                </div>

                <div className="bg-white border rounded p-5">
                    <p className="text-sm text-gray-500">Expiring Within 30 Days</p>
                    <h2 className="text-2xl font-semibold text-yellow-600 mt-2">{expiringSoonCount}</h2>
                </div>

            </div>

            {/* Add / Edit Form */}
            {showForm && (
                <form
                    onSubmit={handleSubmit}
                    className="bg-white border rounded p-5 mt-6"
                >
                    <h2 className="font-semibold text-lg mb-4">
                        {editingId ? 'Update Medicine' : 'Add New Medicine'}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Medicine Name"
                            className="border rounded p-2.5"
                            required
                        />

                        <input
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            placeholder="Category"
                            className="border rounded p-2.5"
                            required
                        />

                        <input
                            name="price"
                            type="number"
                            min="0"
                            step="0.01"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="Price"
                            className="border rounded p-2.5"
                            required
                        />

                        <input
                            name="quantity"
                            type="number"
                            min="0"
                            value={formData.quantity}
                            onChange={handleChange}
                            placeholder="Quantity"
                            className="border rounded p-2.5"
                            required
                        />

                        <input
                            name="lowStockLimit"
                            type="number"
                            min="0"
                            value={formData.lowStockLimit}
                            onChange={handleChange}
                            placeholder="Low Stock Limit"
                            className="border rounded p-2.5"
                            required
                        />

                        <input
                            name="expiryDate"
                            type="date"
                            value={formData.expiryDate}
                            onChange={handleChange}
                            className="border rounded p-2.5"
                            required
                        />

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Medicine Description"
                            className="border rounded p-2.5 md:col-span-2"
                            rows="3"
                            required
                        />

                    </div>

                    <div className="flex gap-3 mt-5">
                        <button
                            type="submit"
                            className="bg-primary text-white px-6 py-2 rounded"
                        >
                            {editingId ? 'Update Medicine' : 'Save Medicine'}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setShowForm(false)
                                setEditingId(null)
                                setFormData(initialForm)
                            }}
                            className="border px-6 py-2 rounded"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {/* Inventory Table */}
            <div className="bg-white border rounded mt-6">

                <div className="p-4 flex flex-wrap justify-between items-center gap-3">
                    <h2 className="font-semibold">Medicine Inventory</h2>

                    <input
                        type="text"
                        placeholder="Search medicine..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border rounded px-3 py-2 text-sm"
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">

                        <thead className="bg-[#F8F9FD] text-gray-600">
                            <tr>
                                <th className="p-3">Medicine</th>
                                <th className="p-3">Category</th>
                                <th className="p-3">Price</th>
                                <th className="p-3">Quantity</th>
                                <th className="p-3">Stock Status</th>
                                <th className="p-3">Expiry Date</th>
                                <th className="p-3">Expiry Status</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredMedicines.map(medicine => (
                                <tr key={medicine._id} className="border-t hover:bg-gray-50">

                                    <td className="p-3 font-medium">{medicine.name}</td>
                                    <td className="p-3">{medicine.category}</td>
                                    <td className="p-3">₹{medicine.price}</td>
                                    <td className="p-3">{medicine.quantity}</td>

                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded text-xs ${
                                            getStockStatus(medicine) === 'Low Stock'
                                                ? 'bg-orange-100 text-orange-600'
                                                : 'bg-green-100 text-green-600'
                                        }`}>
                                            {getStockStatus(medicine)}
                                        </span>
                                    </td>

                                    <td className="p-3">
                                        {new Date(medicine.expiryDate).toLocaleDateString()}
                                    </td>

                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded text-xs ${
                                            getExpiryStatus(medicine) === 'Expired'
                                                ? 'bg-red-100 text-red-600'
                                                : getExpiryStatus(medicine) === 'Expiring Soon'
                                                ? 'bg-yellow-100 text-yellow-700'
                                                : 'bg-green-100 text-green-600'
                                        }`}>
                                            {getExpiryStatus(medicine)}
                                        </span>
                                    </td>

                                    <td className="p-3">
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => handleEdit(medicine)}
                                                className="text-blue-600"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(medicine._id)}
                                                className="text-red-500"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>

                                </tr>
                            ))}

                            {filteredMedicines.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="text-center p-6 text-gray-500">
                                        No medicines found.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>
            </div>

        </div>
    )
}

export default Pharmacy
