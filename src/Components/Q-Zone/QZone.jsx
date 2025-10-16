import swimming from '../../assets/swimming.png';
import playground from '../../assets/playground.png';
import classpic from '../../assets/class.png';
import bg from '../../assets/bg.png';

const QZone = () => {
    return (
        <div>
            <h2 className='font-semibold py-3'>Q-Zone</h2>
            <div>
                <img src={swimming} alt="" />
                <img src={playground} alt="" />
                <img src={classpic} alt="" />
                <img src={bg} alt="" />
            </div>
        </div>
    );
};

export default QZone;