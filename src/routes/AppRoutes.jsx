import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/home/Home';

const TableSortFilter = lazy(() => import('../pages/tableSortFilter/TableSortFilter'))
const InfiniteScrollwithPagination = lazy(() => import('../pages/infiniteScrollwithPagination/InfiniteScrollwithPagination'))

const AppRoutes = () => {
    return (
        <Suspense fallback={<div>loading....</div>}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/table-sort-filter" element={<TableSortFilter />} />
                <Route path="infinite-scroll" element={<InfiniteScrollwithPagination />} />
            </Routes>
        </Suspense>
    );
}

export default AppRoutes;