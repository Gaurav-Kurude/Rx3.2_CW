import { useSelector, useDispatch } from "react-redux";
import { likeButtonPress } from "./postSlice";

const Posts = () =>{
    const dispatch = useDispatch();
    const posts = useSelector((state) => {
        console.log(state.post)
        return state.post;
    });
    return(
        <>
          {posts.posts.map((post) => (
            <div key={post.postId}>
                <p>{post.caption}</p>
                <button onClick={() => dispatch(likeButtonPress(post.postId))}>{post.likes} Likes</button>
            </div>
          ))}
        </>
    )
}

export default Posts;