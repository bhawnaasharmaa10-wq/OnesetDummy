import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, TouchableOpacity, Alert, Image, TextInput, } from 'react-native';
import Header from '../Common/Header';
import NetInfo from '@react-native-community/netinfo';
import { useDispatch, useSelector } from 'react-redux';
import { addOfflineLike, addOfflineComment, addOfflinePost, clearOfflineActions } from '../Redux/ProfileSlice';
import { AppImages } from '../res';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CognitoUserPool } from 'amazon-cognito-identity-js';

const HomeScreen = () => {
    const dispatch = useDispatch();
    const {
        likes: offlineLikes,
        comments: offlineComments,
        posts: offlinePosts,
    } = useSelector(state => state.offlineActions);

    const [posts, setPosts] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const [isConnected, setIsConnected] = useState(true);
    const [newPostText, setNewPostText] = useState('');
    const [selectedImage, setSelectedImage] = useState(null);
    const [recentlySyncedPosts, setRecentlySyncedPosts] = useState({
        posts: [],
        likes: [],
        comments: [],
    });
    const [showTestLogin, setShowTestLogin] = useState(false);
    const [testEmail, setTestEmail] = useState('');
    const [testPassword, setTestPassword] = useState('');

    console.log("Access Token:", result.getAccessToken().getJwtToken());
    console.log("ID Token:", result.getIdToken().getJwtToken());
    console.log("Refresh Token:", result.getRefreshToken().getToken());


    useEffect(() => {
        setPosts(offlinePosts);
    }, [offlinePosts]);

    useEffect(() => {
        const checkConnection = async () => {
            const state = await NetInfo.fetch();
            setIsConnected(state.isConnected);
        };
        checkConnection();

        const unsubscribe = NetInfo.addEventListener(state => {
            if (!state.isConnected) {

            } else {
                if (offlineLikes.length || offlineComments.length || offlinePosts.length) {
                    syncOfflineActions();
                }
            }
            setIsConnected(state.isConnected);
        });

        return () => unsubscribe();
    }, [offlineLikes, offlineComments, offlinePosts]);

    const syncOfflineActions = () => {
        let synced = {
            posts: [],
            comments: [],
            likes: [],
        };
        setPosts(prevPosts => {
            const filteredPrevPosts = prevPosts.filter(
                post => !offlinePosts.find(offlinePost => offlinePost.id === post.id)
            );
            let updatedPosts = filteredPrevPosts.map(post => {
                if (offlineLikes.find(like => like.postId === post.id)) {
                    synced.likes.push(post.id);
                    return { ...post, liked: true };
                }
                return post;
            });
            offlineComments.forEach(comment => {
                const index = updatedPosts.findIndex(p => p.id === comment.postId);
                if (index !== -1) {
                    synced.comments.push(comment);
                    updatedPosts[index] = {
                        ...updatedPosts[index],
                        comments: [...updatedPosts[index].comments, {
                            id: Date.now() + Math.random(),
                            text: comment.text,
                        }]
                    };
                }
            });
            const syncedPosts = offlinePosts.map(post => {
                synced.posts.push(post);
                return {
                    ...post,
                    isLocal: false,
                };
            });
            return [...syncedPosts, ...updatedPosts];
        });
        setRecentlySyncedPosts(synced);
        dispatch(clearOfflineActions());
    };

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setPosts(offlinePosts);
        setRefreshing(false);
    }, [offlinePosts]);

    const toggleLike = (postId) => {
        if (!isConnected) {
            dispatch(addOfflineLike({ postId }));
        }
        setPosts(prev =>
            prev.map(post =>
                post.id === postId ? { ...post, liked: !post.liked } : post
            )
        );
    };
    const options = {
        mediaType: 'photo',
        maxWidth: 800,
        maxHeight: 800,
        quality: 0.8,
    };
    const addComment = (postId, commentText) => {
        if (!commentText) return;
        if (!isConnected) {
            dispatch(addOfflineComment({ postId, text: commentText }));
        }
        setPosts(prev =>
            prev.map(post =>
                post.id === postId
                    ? {
                        ...post,
                        comments: [...post.comments, { id: Date.now(), text: commentText }],
                    }
                    : post
            )
        );
    };

    const handleCreatePost = (imageUri = selectedImage) => {
        if (!newPostText && !imageUri) {
            Alert.alert('Post content', 'Please add some text or select an image.');
            return;
        }
        const newPost = {
            id: Date.now(),
            title: newPostText,
            user: { id: 0, username: 'You' },
            image: selectedImage,
            liked: false,
            comments: [],
            isLocal: !isConnected,
        };
        setPosts(prev => [newPost, ...prev]);
        setNewPostText('');
        dispatch(addOfflinePost(newPost));
        setSelectedImage(null);
        if (isConnected) {
            console.log('Post created online:', newPost);
        }
    };

    const selectImageFromGallery = () => {
        launchImageLibrary(options, (response) => {
            if (response.didCancel) return;
            if (response.errorCode) {
                Alert.alert('Error', response.errorMessage);
                return;
            }
            if (response.assets && response.assets.length > 0) {
                const uri = response.assets[0].uri;
                setSelectedImage(uri);
            }
        });
    };

    const takePhotoWithCamera = () => {
        launchCamera(options, (response) => {
            if (response.didCancel) return;
            if (response.errorCode) {
                Alert.alert('Error', response.errorMessage);
                return;
            }
            if (response.assets && response.assets.length > 0) {
                const uri = response.assets[0].uri;
                setSelectedImage(uri);
            }
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Social" />
            <View style={styles.newPostContainer}>
                <View style={{ alignItems: 'center', height: 50, marginTop: 40 }}>
                    <TextInput
                        placeholder=" What's on your mind?"
                        style={styles.newPostInput}
                        value={newPostText}
                        onChangeText={setNewPostText}
                    />
                    <Image source={{ uri: selectedImage }} style={styles.selectedImagePreview} />
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 10, gap: 10, marginTop: 30 }}>
                    <TouchableOpacity onPress={selectImageFromGallery} style={styles.imageButton}>
                        <Image source={AppImages.gallery} style={{ width: 15, height: 15 }} />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={takePhotoWithCamera} style={styles.imageButton}>
                        <Image source={AppImages.camera} style={{ width: 15, height: 15 }} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.newPostButton} onPress={handleCreatePost}>
                        <Text style={styles.commentButton}>Post</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={{ alignSelf: 'center' }}>
                <TouchableOpacity onPress={() => setShowTestLogin(true)}>
                    <Text style={{ color: '#007BFF', fontWeight: 'bold' }}>Login with AWS Cognito</Text>
                </TouchableOpacity>

            </View>

            <ScrollView
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
                {!isConnected && (<Text style={styles.offlineText}> Oops ! No Internet </Text>)}
                {(recentlySyncedPosts.posts.length > 0 ||
                    recentlySyncedPosts.likes.length > 0 ||
                    recentlySyncedPosts.comments.length > 0) && (
                        <View style={styles.syncedSection}>
                            <Text style={styles.syncedTitle}>You</Text>
                            {recentlySyncedPosts.posts.map((post) => (
                                <Image source={{ uri: post.image }} style={styles.postImage} />
                            ))}
                            {recentlySyncedPosts.posts.map((post) => (
                                <Text key={post.id} style={styles.syncedText}>
                                    {post.title}
                                </Text>
                            ))}
                            {recentlySyncedPosts.likes.map((postId) => (
                                <Text key={postId} style={styles.syncedText}>
                                    Liked a post (ID: {postId})
                                </Text>
                            ))}
                            {recentlySyncedPosts.comments.map((comment, index) => (
                                <Text key={index} style={styles.syncedText}>
                                    Commented on Post {comment.postId}: "{comment.text}"
                                </Text>
                            ))}
                        </View>
                    )}

                <View style={styles.postContainer}>
                    {posts.map((post) => (
                        <View key={post.id} style={styles.postCard}>
                            <View style={styles.userInfo}>
                                <Text style={styles.username}>
                                    {post.user.username || 'You'}
                                </Text>
                                {post.isLocal && (
                                    <Text style={styles.pendingSync}>Waiting for internet</Text>
                                )}
                            </View>
                            {post.image && (
                                <Image source={{ uri: post.image }} style={styles.postImage} />
                            )}
                            <Text style={styles.caption}>{post.title}</Text>
                            <TouchableOpacity
                                style={styles.likeButton}
                                onPress={() => toggleLike(post.id)}>
                                <Text style={{ color: post.liked ? 'red' : 'gray' }}>
                                    {post.liked ? ' Liked' : 'Like'}
                                </Text>
                            </TouchableOpacity>
                            <CommentSection post={post} addComment={addComment} />
                        </View>
                    ))}
                </View>
            </ScrollView>
            {showTestLogin && (
                <View style={{
                    position: 'absolute',
                    top: 100,
                    left: 20,
                    right: 20,
                    padding: 20,
                    backgroundColor: '#fff',
                    borderRadius: 10,
                    elevation: 5,
                    shadowColor: '#000',
                }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 16, marginBottom: 10 }}>
                        Test AWS Cognito Login
                    </Text>
                    <TextInput
                        placeholder="Email"
                        value={testEmail}
                        onChangeText={setTestEmail}
                        autoCapitalize="none"
                        style={{
                            borderWidth: 1,
                            borderColor: '#ccc',
                            padding: 10,
                            borderRadius: 5,
                            marginBottom: 10,
                        }}
                    />
                    <TextInput
                        placeholder="Password"
                        secureTextEntry
                        value={testPassword}
                        onChangeText={setTestPassword}
                        style={{
                            borderWidth: 1,
                            borderColor: '#ccc',
                            padding: 10,
                            borderRadius: 5,
                            marginBottom: 10,
                        }}
                    />
                    <TouchableOpacity
                        onPress={async () => {
                            try {
                                const result = await loginUser(testEmail, testPassword);
                                console.log('Cognito login success:', result);
                                Alert.alert('Success', 'Logged in successfully via Cognito');
                                setShowTestLogin(false);
                            } catch (err) {
                                console.error('Cognito login error:', err);
                                Alert.alert('Login Failed', err.message || 'Something went wrong');
                            }
                        }}
                        style={{
                            backgroundColor: '#007BFF',
                            padding: 10,
                            borderRadius: 5,
                            alignItems: 'center',
                            marginBottom: 10,
                        }}
                    >
                        <Text style={{ color: '#fff' }}>Login</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setShowTestLogin(false)}>
                        <Text style={{ color: 'red', textAlign: 'center' }}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            )}

        </SafeAreaView>
    );
};

const CommentSection = ({ post, addComment }) => {
    const [commentText, setCommentText] = useState('');

    return (
        <View style={styles.commentSection}>
            {post.comments.map((comment) => (
                <Text key={comment.id} style={styles.commentText}>
                    {comment.text}
                </Text>
            ))}
            <View style={styles.commentInputContainer}>
                <TextInput
                    value={commentText}
                    onChangeText={setCommentText}
                    placeholder="Add a comment..."
                    style={styles.commentInput}
                />
                <TouchableOpacity
                    onPress={() => {
                        addComment(post.id, commentText);
                        setCommentText('');
                    }}
                >
                    <Text style={styles.commentButton}>Post</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    offlineText: {
        textAlign: 'center',
        padding: 10,
        color: 'red',
        fontWeight: 'bold',
    },
    newPostContainer: {
        padding: 5,
        marginTop: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectedImagePreview: {
        width: '90%',
        height: '20%',
        resizeMode: 'contain',
        marginVertical: 10,
    },
    newPostInput: {
        borderWidth: 0.5,
        borderColor: '#ccc',
        borderRadius: 5,
        width: 270,
        height: 40,
    },
    postContainer: {
        paddingHorizontal: 10,
        marginTop: 10,
    },
    postCard: {
        backgroundColor: '#fff',
        borderRadius: 10,
        marginBottom: 20,
        overflow: 'hidden',
        paddingBottom: 10,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
    },
    avatar: {
        width: 30,
        height: 30,
        borderRadius: 30,
        marginRight: 10,
    },
    username: {
        fontWeight: '600',
        fontSize: 15,
        color: '#333',
    },
    pendingSync: {
        marginLeft: 10,
        fontSize: 12,
        color: 'orange',
    },
    postImage: {
        width: '100%',
        height: 250,
        resizeMode: 'cover',
    },
    caption: {
        paddingHorizontal: 10,
        paddingVertical: 10,
        fontSize: 14,
        color: '#444',
    },
    likeButton: {
        paddingHorizontal: 10,
        marginBottom: 10,
    },
    commentSection: {
        paddingHorizontal: 10,
    },
    commentText: {
        fontSize: 13,
        color: '#555',
        marginVertical: 2,
    },
    commentInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
    },
    commentInput: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 5,
        marginRight: 10,
        fontSize: 13,
    },
    commentButton: {
        color: '#007BFF',
        fontWeight: 'bold',
    },
    syncedSection: {
        padding: 20,
        backgroundColor: '#F2FCFC',
    },
    syncedTitle: {
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 5,
        color: '#007BFF',
    },
    syncedText: {
        fontSize: 14,
        color: '#333',
        marginVertical: 2,
    },
});

