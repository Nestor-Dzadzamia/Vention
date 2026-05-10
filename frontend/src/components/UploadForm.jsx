import { useState } from "react";

export default function UploadForm({ onProductAdded }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        let imagePath = null;

        if (file) {
            const formData = new FormData();
            formData.append('file', file);

            const uploadResult = await fetch('http://localhost:5095/api/upload', {
                method: 'POST',
                body: formData 
            });

            const uploadData = await uploadResult.json();
            imagePath = uploadData.imagePath;
        }

        if (imagePath === null || imagePath === '') {
            imagePath = '/uploads/default.webp';
        }

        await fetch('http://localhost:5095/api/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify({ title, description, imagePath })
        });

        setTitle('');
        setDescription('');
        setFile(null);
        setLoading(false);
        onProductAdded();
    }


    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Add New Product</h2>

            <input
                required 
                type="text"
                placeholder="Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full border rounded px-4 py-2 mb-3" 
            />

            <textarea 
                placeholder="Description"
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full border rounded px-4 py-2 mb-3"
                rows={3}
            />

            <label className="flex items-center justify-center w-full gap-4 mb-3">
                <input 
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    value={file ? undefined : ""}
                    onChange={e => setFile(e.target.files[0])}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:bg-orange-600 file:text-white hover:file:bg-orange-700 file:cursor-pointer cursor-pointer file:border-2 file:border-black"
                />
            </label>
            
            <button
                type="submit"
                disabled={loading}
                className="bg-orange-600 text-white px-6 py-2 rounded hover:bg-orange-700 disabled:opacity-50 border-2 border-orange-950 cursor-pointer"
            >
                {loading ? 'Adding...' : 'Add product'}
            </button>
        </form>
    )
}