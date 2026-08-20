import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import { useTheme, useMediaQuery } from '@mui/material';

export default function CBreadcrumbs(props) {
    const theme = useTheme();
	const isUnderMd = useMediaQuery(theme.breakpoints.down("md"))
	const isUnderSm = useMediaQuery(theme.breakpoints.down("sm"))
    return (
        <Box sx={{pt: isUnderMd ? isUnderSm ? 2 : 2.5 : 3.5}}>
            <Breadcrumbs>
            {
                props.data.map((i,l) => (
                    <div key={l}>
                    {
                        props.data.length - 1  === l ? (
                            <Typography color="text.grey.500">{i.t}</Typography>
                        ):(
                            <Link underline="none" color="secondary" href={i.l}>{i.t}</Link>
                        )
                    }
                    </div>
                ))
            }
            </Breadcrumbs>
        </Box>
    )
}