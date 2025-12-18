import { useEffect, useState } from "react";
import { TABLE_THEADER } from "../../constants/app";
import Skeleton from "../skeleton/Skeleton";
const Table = ({ isLoading, comments }) => {
    const [isSorted, setIsSorted] = useState(null);
    const [selectedCol, setSelectedCol] = useState('');
    const [isNumber, setIsNumber] = useState(null);
    const [sortedComments, setSortedComments] = useState(comments);
    console.log(isLoading)

    const handleSortByColume = (key, isNumber) => {
        setSelectedCol(key);
        setIsSorted(!isSorted);
        setIsNumber(isNumber)
    }

    const getSortIcon = (key) => {
        if (isSorted && key === selectedCol) {
            return '▴'
        } else if (!isSorted && key === selectedCol) {
            return '▾'
        } else {
            return '▴▾'
        }
    }

    const getSortedComments = () => {
        if (!selectedCol) {
            setSortedComments([...comments]);
            return;
        }
        const arr = [...comments];
        let updatedComments = [];
        console.log(selectedCol, isSorted, isNumber, arr)
        if (isNumber) {
            if (isSorted) {
                updatedComments = arr.sort((a, b) => a[selectedCol] - b[selectedCol])
            } else {
                updatedComments = arr.sort((a, b) => b[selectedCol] - a[selectedCol])
            }

        } else {
            if (isSorted) {
                updatedComments = arr.sort((a, b) => a[selectedCol].localeCompare(b[selectedCol]))
            } else {
                updatedComments = arr.sort((a, b) => b[selectedCol].localeCompare(a[selectedCol]))
            }
        }
        setSortedComments(updatedComments);

    }

    useEffect(() => {
        getSortedComments();
    }, [selectedCol, isSorted, comments])

    return (
        <table className="data-table">
            <thead>
                <tr>
                    {TABLE_THEADER.map(({ col, key, isNumber, isSortable }) => (
                        <th onClick={isSortable ? () => handleSortByColume(key, isNumber) : undefined} key={col}>
                            {col} <span className="sort-icon">{isSortable && getSortIcon(key)}</span>
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {isLoading ? (
                    <Skeleton rows={10} cols={4} />
                ) : (
                    sortedComments.map(({ id, likes, body, user: { fullName } }) => (
                        <tr key={id}>
                            <td>{id}</td>
                            <td>{fullName}</td>
                            <td>{body}</td>
                            <td>{likes}</td>
                        </tr>
                    )))}
            </tbody>
        </table>
    )
}

export default Table;