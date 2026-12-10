

export const cookieOptions = {

    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 20 * 60 * 1000,
    path: '/'
};