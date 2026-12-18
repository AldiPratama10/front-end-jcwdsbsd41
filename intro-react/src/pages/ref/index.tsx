import { useRef, useState } from 'react'

export default function RefPage() {
    const inputUsername = useRef<HTMLInputElement>(null);
    const inputPassword = useRef<HTMLInputElement>(null);
    const [displayUsername, setInput] = useState<string>('');

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event?.preventDefault(); // Untuk menghindari refresh halaman saat form disubmit

        const displayUsername = inputUsername?.current?.value?? '';
        setInput(displayUsername);
    };

  return (
    <>
    <h1>Welcome, {displayUsername}</h1>
    <form onSubmit={handleSubmit}>
        <input ref={inputUsername} type="text" placeholder='username' className='input' />
        <input ref={inputPassword} type="password" placeholder='password' className='input' />
        <button type='submit' className='btn bg-green-500'>
          Submit
        </button>
    </form>
    </>
  )
}
