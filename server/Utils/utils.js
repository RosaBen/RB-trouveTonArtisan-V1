export const sendResponse = (res, code, data) => {
  res.setHeader('Content-Type', 'application/json');
  res.statusCode = code;
  res.end(JSON.stringify(data));
};

export const getDataByPathParams = (data, locationType, locationName) => {

  return data.filter((destination) => {
    return destination[locationType].toLowerCase() === locationName.toLowerCase();
  });

};