import { useState, useEffect } from "react";
import { TABLE_SORT_FILTER_PROBLEM_STATEMENT, TABLE_SORT_FILTER_TITLE, TABLE_SORT_FILTER_DESCRIPTION } from "../../constants/app";
import ProblemStatements from "../../components/problemStatements/ProblemStatements";
import Table from "../../components/table/Table";
import useFetch from "../../hooks/useFetch";

const TableSortFilter = () => {
    const url = 'https://dummyjson.com/comments';
    const { data, loading, error } = useFetch(url);
    const [comments, setComments] = useState([]);
    const [inputText, setInputText] = useState('');

    if (error) return <p>{error}</p>;

    const handleOnChange = value => {
        setInputText(value);
    }

    const getExtractedValue = (obj) => {
        let values = [];
        for (const key in obj) {
            let val = obj[key];
            if (val === null) continue;
            if (typeof val === 'object') {
                values = values.concat(getExtractedValue(val));
            } else {
                values.push(String(val).toLowerCase())
            }
        }
        return values
    }
    const filterComments = () => {
        if (!inputText) return data?.comments ?? [];

        const search = inputText.toLowerCase();

        return [...data?.comments].filter(comment =>
            getExtractedValue(comment).some(value =>
                value.toLowerCase().includes(search)
            )
        );
    }
    useEffect(() => {
        const newComments = data.comments;
        setComments(newComments)
    }, [data]);

    useEffect(() => {
        setComments(filterComments());
    }, [inputText]);

    return (
        <div className="problem-body">
            <h1>{TABLE_SORT_FILTER_TITLE}</h1>
            <hr />
            <div>
                <ProblemStatements
                    title={TABLE_SORT_FILTER_DESCRIPTION}
                    statements={TABLE_SORT_FILTER_PROBLEM_STATEMENT} />
            </div>
            <hr />
            <div>
                <div className="solution-header">
                    <h3>Solution:</h3>
                    <input
                        value={inputText}
                        onChange={(e) => handleOnChange(e.target.value)}
                        placeholder="Search table...." />
                </div>
                <Table loading={loading} comments={comments} />
            </div>
        </div>
    )
}

export default TableSortFilter;