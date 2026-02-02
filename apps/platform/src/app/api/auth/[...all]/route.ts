import {auth, toNextJsHandler} from '@lambda-studio/auth/server';

export const {POST, GET} = toNextJsHandler(auth);
