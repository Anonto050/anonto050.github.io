import {useState} from 'react';
import {NextPage} from 'next';
import {Audio} from 'react-loader-spinner';
import Achievements from '../components/Achievements';
import Leadership from '../components/Leadership';
import Skills from '../components/Skills';


const Style={
    height: 498,
    width: 680,
    frameborder: 0
}

const Misc: NextPage<unknown> = () => {
    const [loading, setLoading] = useState(true);

    return (
        <div className="items-center">
            <Achievements />
            <Leadership />
            <Skills />
        </div>
    );
};

export default Misc;
