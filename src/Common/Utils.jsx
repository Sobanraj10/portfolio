// Async storage Getitem ;
export const getItem = async (key) => {
  try {
    return await localStorage.getItem(key);
  } catch (e) {
    // error reading value
    console.log("ERROR " + JSON.stringify(e));

    return null;
  }
};

// asynstorage set item
export const storeItem = async (key, value) => {
  try {
    LOG("STORING Key : " + key + " Value : " + value);
    return await localStorage.setItem(key, value);
  } catch (e) {
    // saving error
    console.log("ERROR " + JSON.stringify(e));

    return null;
  }
};

// asynstorage Remove item
export const removeItem = async (key) => {
  try {
    LOG("Removing Key : " + key);
    return await localStorage.removeItem(key);
  } catch (e) {
    // saving error
    console.log("ERROR " + JSON.stringify(e));
    return null;
  }
};
