
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Trophy, Newspaper, Users, Goal,
  Star, Plus, Trash2, Activity
} from "lucide-react";
import "./style.css";

const initialPlayers = [
  {id:1,name:"ياسر",position:"جناح أيسر",number:7},
  {id:2,name:"علاء",position:"حارس",number:1},
  {id:3,name:"محمد",position:"جناح ايمن",number:8},
  {id:4,name:"أحمد",position:"مدافع",number:9},
  {id:5,name:"عمار",position:"مهاجم",number:4}
];

function App() {
  const [page,setPage] = useState("home");
  const [players,setPlayers] = useState(
    JSON.parse(localStorage.getItem("players") || "null") || initialPlayers
  );
  const [news,setNews] = useState(
    JSON.parse(localStorage.getItem("news") || "[]")
  );
  const [matches,setMatches] = useState(
    JSON.parse(localStorage.getItem("matches") || "[]")
  );

  function save(key,data,setter) {
    setter(data);
    localStorage.setItem(key,JSON.stringify(data));
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>⚽ MatchZone</h2>
        <p>YOUR GAME. YOUR STATS.</p>

        <button onClick={()=>setPage("home")}>
          <Activity/> الرئيسية
        </button>

        <button onClick={()=>setPage("matches")}>
          <Trophy/> المباريات
        </button>

        <button onClick={()=>setPage("players")}>
          <Users/> اللاعبون
        </button>

        <button onClick={()=>setPage("news")}>
          <Newspaper/> الأخبار
        </button>
      </aside>

      <main className="main">
        <header>
          <span>مساحة فريقك الرياضية</span>
          <h1>MatchZone</h1>
        </header>

        {page==="home" && (
          <Home
            players={players}
            matches={matches}
            news={news}
          />
        )}

        {page==="players" && (
          <Players
            players={players}
            setPlayers={v=>save("players",v,setPlayers)}
          />
        )}

        {page==="news" && (
          <News
            news={news}
            setNews={v=>save("news",v,setNews)}
          />
        )}

        {page==="matches" && (
          <Matches
            players={players}
            matches={matches}
            setMatches={v=>save("matches",v,setMatches)}
          />
        )}
      </main>
    </div>
  );
}

function Home({players,matches,news}) {
  const goals = matches.reduce(
    (sum,m)=>sum+m.events.filter(e=>e.type==="goal").length,0
  );

  return (
    <>
      <section className="hero">
        <h1>كل مباراة لها حكاية وأرقام.</h1>
        <p>تابع أداء أصحابك وسجل كل هدف وأسيست.</p>
      </section>

      <div className="stats">
        <Stat title="اللاعبون" value={players.length}/>
        <Stat title="المباريات" value={matches.length}/>
        <Stat title="الأهداف" value={goals}/>
        <Stat title="الأخبار" value={news.length}/>
      </div>

      <h2>آخر الأخبار</h2>
      {news.slice(0,5).map(n=>(
        <div className="card" key={n.id}>
          <h3>{n.title}</h3>
          <p>{n.body}</p>
        </div>
      ))}
    </>
  );
}

function Stat({title,value}) {
  return (
    <div className="card stat">
      <h2>{value}</h2>
      <p>{title}</p>
    </div>
  );
}

function Players({players,setPlayers}) {
  const [name,setName] = useState("");
  const [position,setPosition] = useState("جناح");
  const [number,setNumber] = useState("");

  function addPlayer(e) {
    e.preventDefault();
    if(!name.trim()) return;

    setPlayers([
      ...players,
      {
        id:Date.now(),
        name,
        position,
        number:Number(number)||players.length+1
      }
    ]);

    setName("");
    setNumber("");
  }

  return (
    <>
      <h2>لاعبو الفريق</h2>

      <form className="card" onSubmit={addPlayer}>
        <input
          placeholder="اسم اللاعب"
          value={name}
          onChange={e=>setName(e.target.value)}
          required
        />

        <select
          value={position}
          onChange={e=>setPosition(e.target.value)}
        >
          {["حارس مرمى","مدافع","ظهير","وسط","جناح","مهاجم"].map(p=>(
            <option key={p}>{p}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="رقم القميص"
          value={number}
          onChange={e=>setNumber(e.target.value)}
        />

        <button className="primary">إضافة لاعب</button>
      </form>

      <div className="grid">
        {players.map(p=>(
          <div className="card player" key={p.id}>
            <div className="avatar">{p.number}</div>
            <h3>{p.name}</h3>
            <p>{p.position}</p>
            <button
              onClick={()=>setPlayers(players.filter(x=>x.id!==p.id))}
            >
              <Trash2 size={16}/>
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

function News({news,setNews}) {
  const [title,setTitle] = useState("");
  const [body,setBody] = useState("");
  const [player,setPlayer] = useState("");

  function add(e) {
    e.preventDefault();

    setNews([
      {id:Date.now(),title,body,player},
      ...news
    ]);

    setTitle("");
    setBody("");
    setPlayer("");
  }

  return (
    <>
      <h2>أخبار اللاعبين</h2>

      <form className="card" onSubmit={add}>
        <input
          placeholder="عنوان الخبر"
          value={title}
          onChange={e=>setTitle(e.target.value)}
          required
        />

        <input
          placeholder="اسم اللاعب"
          value={player}
          onChange={e=>setPlayer(e.target.value)}
        />

        <textarea
          placeholder="تفاصيل الخبر"
          value={body}
          onChange={e=>setBody(e.target.value)}
        />

        <button className="primary">نشر الخبر</button>
      </form>

      {news.map(n=>(
        <div className="card" key={n.id}>
          <small>{n.player}</small>
          <h3>{n.title}</h3>
          <p>{n.body}</p>
          <button onClick={()=>setNews(news.filter(x=>x.id!==n.id))}>
            <Trash2 size={16}/>
          </button>
        </div>
      ))}
    </>
  );
}

function Matches({players,matches,setMatches}) {
  const [title,setTitle] = useState("");
  const [selected,setSelected] = useState([]);
  const [date,setDate] = useState(
    new Date().toISOString().slice(0,10)
  );

  function create(e) {
    e.preventDefault();
    if(!selected.length) return;

    setMatches([
      {
        id:Date.now(),
        title,
        date,
        status:"قيد التسجيل",
        score:0,
        events:[],
        players:selected.map(id=>({
          playerId:id,
          goals:0,
          assists:0,
          rating:0
        }))
      },
      ...matches
    ]);

    setTitle("");
    setSelected([]);
  }

  function updateMatch(id,fn) {
    setMatches(matches.map(m=>m.id===id?fn(m):m));
  }

  function addEvent(match,type,playerId) {
    updateMatch(match.id,m=>({
      ...m,
      score:m.score+(type==="goal"?1:0),
      events:[
        ...m.events,
        {id:Date.now(),type,playerId}
      ],
      players:m.players.map(p=>
        p.playerId===playerId
          ? {...p,[type==="goal"?"goals":"assists"]:
              p[type==="goal"?"goals":"assists"]+1}
          : p
      )
    }));
  }

  function rate(match,playerId,value) {
    updateMatch(match.id,m=>({
      ...m,
      players:m.players.map(p=>
        p.playerId===playerId
          ? {...p,rating:Number(value)}
          : p
      )
    }));
  }

  function finish(match) {
    updateMatch(match.id,m=>({...m,status:"انتهت"}));
  }

  return (
    <>
      <h2>المباريات</h2>

      <form className="card" onSubmit={create}>
        <input
          placeholder="اسم المباراة"
          value={title}
          onChange={e=>setTitle(e.target.value)}
          required
        />

        <input
          type="date"
          value={date}
          onChange={e=>setDate(e.target.value)}
        />

        <h3>اختيار التشكيلة</h3>

        {players.map(p=>(
          <label className="check" key={p.id}>
            <input
              type="checkbox"
              checked={selected.includes(p.id)}
              onChange={e=>setSelected(
                e.target.checked
                  ? [...selected,p.id]
                  : selected.filter(id=>id!==p.id)
              )}
            />
            {p.name} - {p.position}
          </label>
        ))}

        <button className="primary">إنشاء المباراة</button>
      </form>

      {matches.map(m=>(
        <div className="card match" key={m.id}>
          <h3>{m.title}</h3>
          <small>{m.date} · {m.status}</small>

          <div className="score">{m.score} - الخصم</div>

          {m.status!=="انتهت" && m.players.map(p=>{
            const player=players.find(x=>x.id===p.playerId);
            if(!player) return null;

            return (
              <div className="match-player" key={p.playerId}>
                <b>{player.name}</b>
                <span>⚽ {p.goals}</span>
                <span>🎯 {p.assists}</span>

                <select
                  value={p.rating}
                  onChange={e=>rate(m,p.playerId,e.target.value)}
                >
                  <option value="0">التقييم</option>
                  {[1,2,3,4,5,6,7,8,9,10].map(x=>(
                    <option key={x} value={x}>{x}/10</option>
                  ))}
                </select>

                <button onClick={()=>addEvent(m,"goal",p.playerId)}>
                  ⚽ هدف
                </button>

                <button onClick={()=>addEvent(m,"assist",p.playerId)}>
                  🎯 أسيست
                </button>
              </div>
            );
          })}

          {m.status!=="انتهت" && (
            <button className="primary" onClick={()=>finish(m)}>
              إنهاء المباراة
            </button>
          )}
        </div>
      ))}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App/>);
