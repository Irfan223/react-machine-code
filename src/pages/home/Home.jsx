import { HOME_TITLE } from "../../constants/app";
import ProblemDropdown from "../../components/problemDropdown/ProblemDropdown";
const Home = () => {
    return (
        <div className="home">
            <h1>{HOME_TITLE}</h1>
            <hr />
            <div>
                <ProblemDropdown />
            </div>
        </div>
    )
}

export default Home