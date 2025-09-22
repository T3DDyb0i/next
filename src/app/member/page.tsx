// BUS*12 Member page
"use client";
import Link from "next/link";
import { useMembers } from "../store/member";

export default function MemberPage() {
    const members = useMembers((state) => state.members);

    return (
      <>
        <ul>
            {members.map((m) => (
                <li key={m.nameEN}>
                    <Link href={`/member/${m.nameEN}`}>
                        {m.nameTH} ({m.nameEN})
                    </Link>
                </li>
            ))}
        </ul>
      </>
    );
}
      

            
    