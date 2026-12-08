console.log('#14. JavaScript homework example file');

const BASE_URL = 'https://jsonplaceholder.typicode.com';

function normalizeSegment(segment = '') {
  return String(segment).replace(/^\/+/, '');
}

async function getData(segment) {
  try {
    const cleanSegment = normalizeSegment(segment);
    const response = await fetch(`${BASE_URL}/${cleanSegment}`);

    if (!response.ok) {
      console.error(`HTTP error! status: ${response.status}`);
      return response.status;
    }

    const data = await response.json();
    console.log('GET request successful:', data);
    return data;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Error during GET request:', message);
    return message;
  }
}

async function postData(segment, data) {
  try {
    const cleanSegment = normalizeSegment(segment);
    const response = await fetch(`${BASE_URL}/${cleanSegment}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorMessage = `HTTP error! status: ${response.status}`;
      console.error('Error during POST request:', errorMessage);
      return errorMessage;
    }

    const result = await response.json();
    console.log('POST request successful:', result);
    return result;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Error during POST request:', message);
    return message;
  }
}

async function putData(id, data) {
  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorMessage = `HTTP error! status: ${response.status}`;
      console.error('Error during PUT request:', errorMessage);
      return errorMessage;
    }

    const result = await response.json();
    console.log('PUT request successful:', result);
    return result;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Error during PUT request:', message);
    return message;
  }
}

async function patchData(id, data) {
  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorMessage = `HTTP error! status: ${response.status}`;
      console.error('Error during PATCH request:', errorMessage);
      return errorMessage;
    }

    const result = await response.json();
    console.log('PATCH request successful:', result);
    return result;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error('Error during PATCH request:', message);
    return message;
  }
}

async function deleteData(id) {
  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      console.error(`Failed to delete post with id ${id}. Status: ${response.status}`);
      return response.status;
    }

    console.log(`Post with id ${id} has been successfully deleted.`);
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Error during deletion: ${message}`);
    return message;
  }
}

export { getData, postData, putData, patchData, deleteData };

