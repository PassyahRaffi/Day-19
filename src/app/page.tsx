"use client";

// import Link from "next/link";
import { useEffect, useState } from "react";

// type Mahasiswa = {
//   nim: string,
//   nama: string,
//   umur: string
// }

export default function Home() {
  const [email, setEmail] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  console.log('email = ', email);
  console.log('password = ', password);
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // if (!email.includes(".com")) {
    //   alert("Email invalid");
    //   return;
    // }
    if (password.length < 5) {
      alert("password harus 5 karakter lebih");
      return;
    }

    alert("Success");
  };


  useEffect(() => {
    // Jalankan hanya di browser
    const savedEmail = localStorage.getItem("email");
    setEmail(savedEmail);
  }, []);
  // const [mahasiswa, setMahasiswa] = useState([
  //   {
  //     nim: '432534',
  //     nama: 'Reva',
  //     umur: '22 Th'
  //   },
  //   {
  //     nim: '998883',
  //     nama: 'Faiz',
  //     umur: '30 Th'
  //   },
  //   {
  //     nim: '34444433',
  //     nama: 'Passyah',
  //     umur: '17 Th'
  //   },
  // ])
  // const [count, setCount] = useState(0);

  // const eventHandling = (e: number) => {
  //   setCount(e)
  // }

  return (
    <div className="container mx-auto px-6 py-20 max-w-[1600px]">

      <p>Hai, {email}</p>
      {/* <form className="grid gap-5" onSubmit={handleSubmit}>
        <div className="grid gap-1">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="input email"
            className="border px-2"
            onChange={(e) => setEmail(e.target.value)}
          ></input>
        </div>
        <div className="grid gap-1">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="text"
            name="password"
            placeholder="input Password"
            className="border px-2"
            onChange={(e) => setPassword(e.target.value)}
          ></input>
        </div>

        <button type="submit" className="bg-gray-200 px-5">
          Submit
        </button>
      </form> */}

      {/* <div className="text-2xl font-bold mb-20">Count = {count}</div> */}
      {/* <div className="text-2xl font-bold mb-20">{count} Buah</div> */}

      {/* <div className="grid gap-5">
        <button
          className="bg-gray-400 rounded-lg px-5 py-2 cursor-pointer"
          onClick={() => eventHandling(count + 1)}
        >
          Tambah 1
        </button>

        <button
          className="bg-gray-400 rounded-lg px-5 py-2 cursor-pointer"
          onClick={() => eventHandling(count - 1)}
        >
          Kurang 1
        </button>

        <button
          className="bg-gray-400 rounded-lg px-5 py-2 cursor-pointer"
          onClick={() => eventHandling(0)}
        >
          Reset
        </button>
      </div> */}

      {/* <Link href={'/about'}>pindah ke about</Link> */}

      {/* <ul className="grid grid-cols-3 gap-2.5">
        {
          mahasiswa.map((data: Mahasiswa, idx: number) => {
            return (
              <li className="border rounded-lg p-5" key={data.nim}>
                <p>{data.nim}</p>
                <p>{data.nama}</p>
                <p>{data.umur}</p>
              </li>
            )
          })
        }
      </ul> */}
    </div>
  );
}
