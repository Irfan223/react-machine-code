import { useState, useEffect } from "react";
import { TABLE_SORT_FILTER_PROBLEM_STATEMENT, TABLE_SORT_FILTER_TITLE, TABLE_SORT_FILTER_DESCRIPTION } from "../../constants/app";
import ProblemStatements from "../../components/problemStatements/ProblemStatements";
import Table from "../../components/table/Table";

const TableSortFilter = () => {
    const url = 'https://dummyjson.com/comments';
    const [comments, setComments] = useState([]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setLoding] = useState(false);

    const getComments = async () => {
        setLoding(true);
        try {
            const response = await fetch(url);
            const data = await response.json();
            setComments(data.comments);
        } catch (error) {
            console.error('Error fetching comments:', error);
        } finally{
            setLoding(false)
        }
    }

    const handleOnChange = value => {
        setInputText(value)
    }
    useEffect(() => {
        getComments();
    }, []);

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
        return comments.filter(item => getExtractedValue(item).some(item => item.includes(inputText)))
    }
    useEffect(() => {
        setComments(filterComments());
        console.log(inputText, comments)
    }, [inputText])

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
                <Table isLoading={isLoading} comments={comments} />
            </div>
        </div>
    )
}

export default TableSortFilter;