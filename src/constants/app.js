export const LABEL = {
    TABLE_SORT_FILTER: "Table Sort & Filter",
    INFINITE_SCROLL: "Infinite Scroll with Pagination"
}

export const HOME_TITLE = "React Machine Code - Practice Problems";
export const DROPDOWN_TITLE = "Practice Common React Interview Problems";
export const SELECT_PROBLEM_TITLE = "Select a Problem to Solve";
export const BACK_TO_HOME = "Back to Home";
export const TABLE_SORT_FILTER_TITLE = "Table Sorting and Filtering";
export const TABLE_SORT_FILTER_DESCRIPTION = "Build a table that supports:";
export const TABLE_SORT_FILTER_PROBLEM_STATEMENT = [
    "Sorting by column ",
    "Text filtering",
    "No external libraries"
];

export const TABLE_THEADER = [
    {col: 'Id', key:'id', isNumber: true, isSortable: true},
    {col: 'Name', key:'fullName', isNumber: false, isSortable: false},
    {col: 'Comment', key: 'body', isNumber: false, isSortable: true},
    {col: 'No. Of Likes', key: 'likes', isNumber: true, isSortable: true}
]