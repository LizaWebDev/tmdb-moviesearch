import { LinearProgress } from '@mui/material';

interface Props {
    loading: boolean;
}

const LinearProgressBar: React.FC<Props> = ({ loading }) => {
    if (!loading) return null;
    return <LinearProgress sx={{ position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 2000 }} />;
};

export default LinearProgressBar;