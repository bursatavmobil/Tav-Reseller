const Config = () => {
    const api = process.env.NEXT_PUBLIC_API_URL;
    if (!api) {
        console.error("Api Tidak Ada / Kosong");
    }
    return api;
}

export default Config;