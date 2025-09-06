export const refreshFrequency = 2000; // update every 2s

const TOKEN = "YOUR_ACCESS_TOKEN_HERE";

export const command = `
  curl -s -H "Authorization: Bearer ${TOKEN}" http://localhost:9863/api/v1/song || true
`;

export const render = ({ output }) => {
  if (!output) return null;

  let data;
  try {
    data = JSON.parse(output);
  } catch (e) {
    return <div>Error parsing JSON</div>;
  }

  const cover = data.imageSrc || "";

  if (!cover) return <div>No cover</div>;

  return (
    <div style={styles.container}>
      <img src={cover} style={styles.cover} />
    </div>
  );
};

const styles = {
  container: {
    position: "fixed", // adjust position as needed
    top: "15px",      
    left: "930px",
    zIndex: 9999,
  },
  cover: {
    width: "164px", // adjust size as needed
    height: "164px",
    borderRadius: "20px",
    objectFit: "cover",
  },
};
