import axios from "axios";

export const getData = async (url, token) => {
  try {
    const response = await axios.get(url, {
      headers: {
        Authorization: token,
      },
    });

    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

export const postData = async (url, data, token = null) => {
  try {
    const headers = token ? { Authorization: token } : {};
    const response = await axios.post(url, data, {
      headers: headers
    });
    return response;
  } catch (error) {
    return error.response.data;
  }
};

export const putData = async (url, data) => {
  try {
    const response = await axios.put(url, data);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

export const deleteData = async (url) => {
  try {
    const response = await axios.delete(url);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
