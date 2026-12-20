import { Timestamp } from 'firebase/firestore';
import reducer, {
  Post,
  PostVote,
  addNewPostVote,
  addPosts,
  deletePostVote,
  deleteSinglePost,
  updatePostVote,
  updatePostsArrayVoteValue,
} from '../postsSlice';

const post = (id: string, numOfVotes = 0): Post => ({
  id,
  creator: 'u1',
  creatorDisplayName: 'user',
  communityId: 'msrit',
  title: `post ${id}`,
  totalComments: 0,
  numOfVotes,
  createdAt: Timestamp.fromMillis(0),
});

const vote = (id: string, voteValue = 1): PostVote => ({
  id,
  postId: id,
  communityId: 'msrit',
  voteValue,
});

const initial = reducer(undefined, { type: '@@init' });

describe('postsSlice', () => {
  it('deletes the matching post', () => {
    const state = reducer(
      reducer(initial, addPosts([post('a'), post('b')])),
      deleteSinglePost(post('a'))
    );
    expect(state.posts.map((p) => p.id)).toEqual(['b']);
  });

  it('keeps every post when deleting one that is not loaded', () => {
    const state = reducer(
      reducer(initial, addPosts([post('a'), post('b')])),
      deleteSinglePost(post('zzz'))
    );
    expect(state.posts.map((p) => p.id)).toEqual(['a', 'b']);
  });

  it('keeps every vote when deleting one that does not exist', () => {
    let state = reducer(initial, addNewPostVote(vote('a')));
    state = reducer(state, deletePostVote(vote('missing')));
    expect(state.postVotes).toHaveLength(1);
  });

  it('updates vote counts on posts and votes', () => {
    let state = reducer(initial, addPosts([post('a', 1)]));
    state = reducer(state, updatePostsArrayVoteValue({ post: post('a'), vote: 5 }));
    state = reducer(state, addNewPostVote(vote('a', 1)));
    state = reducer(state, updatePostVote({ id: 'a', vote: -1 }));
    expect(state.posts[0].numOfVotes).toBe(5);
    expect(state.postVotes[0].voteValue).toBe(-1);
  });
});
