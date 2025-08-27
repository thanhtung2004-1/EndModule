import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

function ProductEdit() {
    const { id } = useParams();
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        api.get(`/products/${id}`).then(res => {
            setTitle(res.data.title);
            setPrice(res.data.price);
            setDescription(res.data.description);
        });
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await api.put(`/products/${id}`, { title, price, description });
        navigate("/products");
    };

    return (
        <div>
            <h4>Sửa sản phẩm</h4>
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
                <button type="submit" className="btn btn-primary">Sửa</button>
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

export default ProductEdit;
