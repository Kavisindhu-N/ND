import { Modal, Box, Typography } from '@mui/material';

const UserModal = ({ open, handleClose, user }) => {
    return (
        <Modal open={open} onClose={handleClose}>
            <Box
                sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 400,
                    bgcolor: 'background.paper',
                    borderRadius: 2,
                    boxShadow: 24,
                    p: 4,
                }}
            >
                {user && (
                    <>
                        <Typography variant='h6' sx={{ mb: 2, fontWeight: 'bold', color: 'primary.main', textAlign: 'center' }}>
                            User Details
                        </Typography>
                        <hr style={{ border: '1px solid #ccc', marginBottom: '24px' }} />

                        <Box sx={{ display: 'grid', rowGap: 2, columnGap: 4 }}>
                            <Typography sx={{ color: 'primary.main' }}>Address</Typography>
                            <Typography>
                                <strong>Street:</strong> {user.address?.street}
                            </Typography>
                            <Typography>
                                <strong>Suite:</strong> {user.address?.suite}
                            </Typography>
                            <Typography>
                                <strong>City:</strong> {user.address?.city}
                            </Typography>
                            <Typography>
                                <strong>Zipcode:</strong> {user.address?.zipcode}
                            </Typography>
                            <Typography>
                                <strong>Geo (Lat, Lng):</strong> {`${user.address?.geo?.lat}, ${user.address?.geo?.lng}`}
                            </Typography>
                            <Typography>
                                <strong>Phone:</strong> {user.phone}
                            </Typography>
                            <Typography>
                                <strong>Website:</strong> {user.website}
                            </Typography>
                            <Typography sx={{ color: 'primary.main' }}>Company</Typography>
                            <Typography>
                                <strong>Company Name:</strong> {user.company?.name}
                            </Typography>
                            <Typography>
                                <strong>Catch Phrase:</strong> {user.company?.catchPhrase}
                            </Typography>
                            <Typography>
                                <strong>Business:</strong> {user.company?.bs}
                            </Typography>
                        </Box>
                    </>
                )}
            </Box>
        </Modal>
    );
};

export default UserModal;
