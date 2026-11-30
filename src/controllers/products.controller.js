import { supabase } from "../config/supabaseClient.js";

export const getAllProducts = async (req, res) => {
    const { data, error } = await supabase.from("products").select("*");

    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }

    res.json(data);
};

export const getProductById = async (req, res) => {
    const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", req.params.id)
        .maybeSingle();

    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    if (!data) {
        res.status(404).json({ error: "Product not found" });
        return;
    }

    res.json(data);
};

export const createProduct = async (req, res) => {
    const { name, description, price, stock, image_url } = req.body;

    const { data, error } = await supabase
        .from("products")
        .insert({ name, description, price, stock, image_url })
        .select()
        .single();

    if (error) {
        res.status(400).json({ error: error.message });
        return;
    }

    res.status(201).json(data);
};

export const updateProduct = async (req, res) => {
    const { name, description, price, stock, image_url } = req.body;

    const { data, error } = await supabase
        .from("products")
        .update({ name, description, price, stock, image_url })
        .eq("id", req.params.id)
        .select()
        .maybeSingle();

    if (error) {
        res.status(400).json({ error: error.message });
        return;
    }
    if (!data) {
        res.status(404).json({ error: "Product not found" });
        return;
    }

    res.json(data);
};

export const deleteProduct = async (req, res) => {
    const { data, error } = await supabase
        .from("products")
        .delete()
        .eq("id", req.params.id)
        .select()
        .maybeSingle();

    if (error) {
        res.status(500).json({ error: error.message });
        return;
    }
    if (!data) {
        res.status(404).json({ error: "Product not found" });
        return;
    }

    res.json({ message: `Product ${data.id} deleted` });
};