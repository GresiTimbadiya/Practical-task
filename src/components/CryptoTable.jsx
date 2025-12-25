import { useEffect, useState } from "react";

const CryptoTable = () => {
    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");
    const [filterData, setFilterData] = useState([]);
    const [rank, setRank] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const recordsPerPage = 10;

    useEffect(() => {
        fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd")
            .then((res) => res.json())
            .then((res) => {
                console.log(res);
                setData(res);
                setFilterData(res);
            });
    }, []);

    useEffect(() => {
        let filter = [...data];
        filter = data.filter((val) => {
            return (
                val.id.toLowerCase().includes(search.toLowerCase()) ||
                val.name.toLowerCase().includes(search.toLowerCase()) ||
                val.symbol.toLowerCase().includes(search.toLowerCase()) ||
                val.current_price.toString().includes(search) ||
                val.market_cap_rank?.toString().includes(search) ||
                val.low_24h?.toString().includes(search) ||
                val.ath_date?.toString().includes(search.toLowerCase())
            );
        });
        if (rank !== "all") {
            filter = filter.filter((val) => {
                return val.market_cap_rank <= rank
            });
        }
        setFilterData(filter);
    }, [search, data, rank]);

    const lastIndex = currentPage * recordsPerPage;
    const firstIndex = lastIndex - recordsPerPage;
    const currentRecords = filterData.slice(firstIndex, lastIndex);
    const totalPages = Math.ceil(filterData.length / recordsPerPage);

    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
    }

    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <h3 className="text-center mb-3">Crypto Table</h3>
                        <div className="row mb-3">
                            <div className="col-md-8">
                                <input
                                    type="text"
                                    className="form-control shadow-sm"
                                    placeholder="Search by name, symbol, price etc."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>

                            <div className="col-md-4">
                                <select
                                    className="form-select shadow-sm"
                                    value={rank}
                                    onChange={(e) => setRank(e.target.value)}
                                >
                                    <option value="all">All Data</option>
                                    <option value="10">Top 10</option>
                                    <option value="50">Top 50</option>
                                    <option value="100">Top 100</option>
                                </select>
                            </div>
                        </div>

                        <div className="table-responsive shadow-sm">
                            <table className="table table-bordered table-hover table-striped align-middle shadow-sm">
                                <thead className="table-dark text-center">
                                    <tr>
                                        <th>No.</th>
                                        <th>Id</th>
                                        <th>Image</th>
                                        <th>Name</th>
                                        <th>Symbol</th>
                                        <th>Price</th>
                                        <th>Market cap rank</th>
                                        <th>Low_24h</th>
                                        <th>ath_date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        currentRecords.map((val, index) => {
                                            return (
                                                <tr key={index}>
                                                    <td>{firstIndex + index + 1}</td>
                                                    <td className="p-0">{val.id}</td>
                                                    <td>
                                                        <img src={val.image} className="rounded-circle border" alt={val.name} width={50} height={50} />
                                                    </td>
                                                    <td className="p-0">{val.name}</td>
                                                    <td>{val.symbol}</td>
                                                    <td>{val.current_price}</td>
                                                    <td>{val.market_cap_rank}</td>
                                                    <td>{val.low_24h}</td>
                                                    <td>{val.ath_date}</td>
                                                </tr>
                                            )
                                        })
                                    }
                                </tbody>
                            </table>
                        </div>

                        <div className="d-flex justify-content-center mt-4">
                            {
                                pages.map((p) => (
                                    <button
                                        key={p}
                                        className={`btn btn-sm mx-1 shadow-sm ${currentPage === p ? "btn-primary" : "btn-outline-primary"
                                            }`}
                                        onClick={() => setCurrentPage(p)}
                                    >
                                        {p}
                                    </button>
                                ))
                            }
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};

export default CryptoTable;