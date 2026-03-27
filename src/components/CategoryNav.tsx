import { Link } from 'react-router-dom';

const categories = [
  { name: 'Men', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6MQTkdIAvD8sCpJpXHtJalT6IlzIeYM3rn1sU2haFJDlThRUyxnF2rusy9pKobzv4vrTP13BemVojJXlOFo-pKVARE-clA4e6AE7eJx-ir9VTyothwSyQUq-Dm1Idp02DQvc0ptfukWAtNsOj_nhituW8M4qisZNnNnCHsz_BdoFjTZf1hllzRYFyum92uNgu6839YZyoR9dYZFO9SG7vsw5_CQl_X_dHlySZ6KncwhkiFFgvV4yGXhSzsnXDCoIEVzoSTx56_lc', active: true },
  { name: 'Women', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBijQLkTHn-huPh8RQch0BC-a-eD0Tb8AP4kB_0SRCQlbYFrSFkZeCdezk3KfVjeJebodUCeGVwBBJmsGNFLk1xbNcc66glCjtqU6lv972urYqiLoDkov7_Dcj4-RzC1v-3OQ2-g9YG0pnEZYabK1pte3z5C6arEzHZNQYMTtrE5Z9hE8uInOGooDH1w10EtQ_DjwgOLNn8U717S-RAsR34MS7vHm4Ex3N6P19vFEg0mQkiVkoHV0f0sj_MtbaDe336e4v93sf2ji0' },
  { name: 'Kids', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOyY-VAnSvpPXx2StWMuHBuTIsVfl3-7AkUtjpd5LWC1-YniOKRnE_203RSrxdjJmYzHPKRXdxP4SOA404XZq1T-s-C3VH6QZhFwSh6pT6b4VArlozNbpiKbKyOfyKXmXJWUbLcnNhrZ1oG7-F2_rJR3kF-cgLFDZ5--vsOkpD-0VWihUeYZM-cQ0cBXJhnX_R4juL57yOhRNQ9A8kefEdC4HWI_8VrOF-BBI77gcjcTtT3u4-Ncw4jmxdgLxsDffvj9UqkV_bUn4' },
  { name: 'New Arrivals', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzIx0hfFk1Od8wAuHy87CC1t6a0h6lyL0hbA6WJgVoYuLfmwdV9pXKAdtO6pg1f01Zs1nV9OZVksFpO5MRi3vAi2B5Dta3xCnJ1AES72E_NDNXrJnGJSeGoUa34Rsys1OY2Obtywv5VWFNsEQYyX7OUCmAbg5GjE-nmSJKfxJUVqRj1SOrhn83wTpigwgVaZWlZAdKk7sUDcqG5IKbqJ5-ZKhHfISPSJqeesuBXmR4MueQaLfzsO_uYI2Bg1___w8CGt_CqSYE88c' },
  { name: 'Sale', icon: 'sell', isSale: true }
];

export default function CategoryNav() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-nowrap md:justify-center gap-8 overflow-x-auto hide-scrollbar pb-4">
          {categories.map((cat) => (
            <Link key={cat.name} className="flex flex-col items-center gap-3 shrink-0 cursor-pointer group outline-none" to={`/collection/${cat.name.toLowerCase().replace(/ /g, '-')}`}>
              <div className={`w-24 h-24 rounded-full flex items-center justify-center overflow-hidden transition-all p-1 ${
                cat.active ? 'ring-4 ring-primary' : 
                cat.isSale ? 'bg-secondary-container ring-4 ring-transparent hover:ring-secondary/30' : 
                'bg-surface-container-high ring-4 ring-transparent hover:ring-primary/30'
              }`}>
                {cat.icon ? (
                  <span className="material-symbols-outlined text-secondary text-3xl font-bold">{cat.icon}</span>
                ) : (
                  <img className="w-full h-full object-cover rounded-full" src={cat.img} alt={cat.name} />
                )}
              </div>
              <span className={`font-bold text-sm ${cat.isSale ? 'text-secondary' : ''}`}>{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
