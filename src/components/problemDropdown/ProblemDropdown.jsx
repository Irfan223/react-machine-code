import {PROBLEMS} from '../../constants/problem';
import { DROPDOWN_TITLE, SELECT_PROBLEM_TITLE } from '../../constants/app';
import { useNavigate } from 'react-router-dom';
const ProblemDropdown = () => {
    const navigate = useNavigate();
    const handleChange = (event) => {
        const selectedPath = event.target.value;
        navigate(selectedPath);
    }
    return <div>
        <h2>{DROPDOWN_TITLE}</h2>
        <div>
            <select className='dropdown-select' onChange={handleChange} defaultValue="">
                <option value="">{SELECT_PROBLEM_TITLE}</option>
                {PROBLEMS.map((problem) => (
                    <option key={problem.label} value={problem.path}>
                        {problem.label}
                    </option>
                ))}
            </select>
        </div>
    </div>
}

export default ProblemDropdown