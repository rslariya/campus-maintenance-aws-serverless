import { CognitoUserPool, CognitoUser, AuthenticationDetails, CognitoUserAttribute } from "amazon-cognito-identity-js";

const pool = new CognitoUserPool({
  UserPoolId: "ap-southeast-2_wqChdgwwY",
  ClientId: "6ibmv09v8uljkkbtndfstan0t9",
});

export const API_URL = "https://zwspvyy9ha.execute-api.ap-southeast-2.amazonaws.com";

export const signUp = (email, password) =>
  new Promise((resolve, reject) => {
    const attrs = [new CognitoUserAttribute({ Name: "email", Value: email })];
    pool.signUp(email, password, attrs, null, (err, res) => (err ? reject(err) : resolve(res)));
  });

export const confirmSignUp = (email, code) =>
  new Promise((resolve, reject) => {
    new CognitoUser({ Username: email, Pool: pool }).confirmRegistration(code, true, (err, res) =>
      err ? reject(err) : resolve(res)
    );
  });

export const signIn = (email, password) =>
  new Promise((resolve, reject) => {
    const user = new CognitoUser({ Username: email, Pool: pool });
    const details = new AuthenticationDetails({ Username: email, Password: password });
    user.authenticateUser(details, { onSuccess: resolve, onFailure: reject });
  });

export const signOut = () => pool.getCurrentUser()?.signOut();

export const getSession = () =>
  new Promise((resolve) => {
    const user = pool.getCurrentUser();
    if (!user) return resolve(null);
    user.getSession((err, session) => resolve(err || !session?.isValid() ? null : session));
  });

export const userFromSession = (session) => {
  const p = session.getIdToken().payload;
  return { email: p.email, groups: p["cognito:groups"] || [] };
};

export async function api(path, options = {}) {
  const session = await getSession();
  if (!session) throw new Error("Please sign in again");
  const res = await fetch(API_URL + path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + session.getIdToken().getJwtToken(),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}