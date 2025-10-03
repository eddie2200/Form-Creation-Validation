// 1. Define the async function
async function fetchUserData() {
  // 2. Define the API URL
  const apiUrl = 'https://jsonplaceholder.typicode.com/users';

  // 3. Select the data container element
  const dataContainer = document.getElementById('api-data');

  try {
    // 4. Fetch the data
    const response = await fetch(apiUrl);

    // 5. Parse the response JSON
    const users = await response.json();

    // 6. Clear the loading message
    dataContainer.innerHTML = '';

    // 7. Create a <ul> to list the users
    const userList = document.createElement('ul');

    // 8. Loop through the users and create <li> for each name
    users.forEach(function (user) {
      const listItem = document.createElement('li');
      listItem.textContent = user.name;
      userList.appendChild(listItem);
    });

    // 9. Append the list to the container
    dataContainer.appendChild(userList);
  } catch (error) {
    // 10. Handle errors
    dataContainer.innerHTML = '';
    dataContainer.textContent = 'Failed to load user data.';
    console.error('Error fetching data:', error);
  }
}

// 11. Run fetchUserData when DOM is loaded
document.addEventListener('DOMContentLoaded', fetchUserData);
