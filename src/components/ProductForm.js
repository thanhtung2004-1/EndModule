import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function ProductForm() {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.post("/products", { title, price, description });
        navigate("/products");
    };

    return (
        <div>
            <h4>Thêm sản phẩm</h4>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Tên sản phẩm</label>
                    <input
                        className="form-control"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label>Giá</label>
                    <input
                        type="number"
                        className="form-control"
                        value={price}
                        onChange={e => setPrice(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label>Mô tả</label>
                    <textarea
                        className="form-control"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary">Thêm</button>
                <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={() => navigate("/products")}
                >
                    Trở lại
                </button>
            </form>
        </div>
    );
}

export default ProductForm;
