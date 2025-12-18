import { Routes, Route } from 'react-router-dom';
import Home from '../pages/home/Home';
import TableSortFilter from '../pages/tableSortFilter/TableSortFilter';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/table-sort-filter" element={<TableSortFilter />} />
        </Routes>
    );
}

export default AppRoutes;