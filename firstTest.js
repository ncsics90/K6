import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,           // 5 virtual users
  duration: '10s',  // test runs for 10 seconds
};

export default function () {
  const url = 'http://20.198.232.178:9998/signin';

  // Define headers
  const headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',  // keep if API expects JSON
    'Authorization': 'Bearer YOUR_TOKEN_HERE', // remove if not needed
  };

  // Define query params (optional, adjust if your API expects them)
  const params = {
    headers: headers,
    params: { userId: 1 }, // example: ?userId=1
  };

  // Send GET request
  let res = http.get(url, params);

  // Checks
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}
